"""A single touch opens gallery media without a hover step or selection delay."""
import unittest

import test_gallery_navigation_browser as fixtures


@unittest.skipUnless(fixtures.sync_playwright, 'Requires Playwright')
class MobileMediaTapBrowserTests(unittest.TestCase):
    setUpClass = classmethod(fixtures.GalleryNavigationBrowserTests.setUpClass.__func__)
    tearDownClass = classmethod(fixtures.GalleryNavigationBrowserTests.tearDownClass.__func__)
    tearDown = fixtures.GalleryNavigationBrowserTests.tearDown
    route = fixtures.GalleryNavigationBrowserTests.route
    photo_response = fixtures.GalleryNavigationBrowserTests.photo_response
    folder_response = fixtures.GalleryNavigationBrowserTests.folder_response

    def setUp(self):
        fixtures.GalleryNavigationBrowserTests.setUp(self)
        self.context.close()
        self.context = self.browser.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
        self.page = self.context.new_page()
        self.page.on('pageerror', lambda error: self.errors.append(str(error)))
        self.page.route('**/*', self.route)
        self.page.goto('https://fjordlens.test/', wait_until='networkidle')
        if self.page.locator('#uiDesignIntroModal').is_visible():
            self.page.locator('#uiDesignIntroLater').click()
        self.page.wait_for_function('state.items.length > 0 && !state.photosLoading')

    def setup_cards(self, view='mapper'):
        self.page.evaluate("""view => {
            state.view = view;
            state.mapperEditMode = false;
            state.mapperPath = 'Album';
            state.photosHasMore = false;
            state.viewerItems = null;
            state.items = [false, true].map((is_video, index) => ({
                id: index + 1, filename: is_video ? 'video.mp4' : 'photo.jpg',
                original_url: '/test/thumb.jpg', thumb_url: '/test/thumb.jpg', is_video,
            }));
            els.grid.innerHTML = '';
            state.items.forEach(appendCard);
            window.openedItems = [];
            window.originalOpenViewer ||= openViewer;
            openViewer = (...args) => { openedItems.push(args[0]); originalOpenViewer(...args); };
        }""", view)

    def test_folder_back_stays_visible_and_only_accepts_right_swipes_from_edge(self):
        page = self.page
        page.evaluate("setView('mapper')")
        page.evaluate("navigateMapperPath('Album/Second')")
        page.evaluate("window.scrollTo(0, 1200)")
        page.wait_for_function("scrollY >= 1000")
        back = page.locator('#mapperUpBtn')
        self.assertTrue(0 <= back.bounding_box()['y'] < 80)

        session = self.context.new_cdp_session(page)

        def swipe(x, dx, dy):
            for kind, step in [('touchStart', 0), ('touchMove', 0.5), ('touchMove', 1), ('touchEnd', None)]:
                points = [] if step is None else [dict(x=x + dx * step, y=400 + dy * step)]
                session.send('Input.dispatchTouchEvent', dict(type=kind, touchPoints=points))

        swipe(100, 120, 0)
        swipe(5, 35, 0)
        swipe(5, 90, -180)
        self.assertEqual(page.evaluate('state.mapperPath'), 'Album/Second')
        swipe(5, 120, 4)
        page.wait_for_function("state.mapperPath === 'Album' && scrollY === 0")
        page.evaluate("window.scrollTo(0, 1200)")
        back.tap()
        page.wait_for_function("state.mapperPath === '' && scrollY === 0")
        self.assertTrue(back.is_disabled())

    def test_one_tap_opens_each_photo_and_video_in_folders_and_timeline(self):
        for view in ('mapper', 'timeline'):
            self.setup_cards(view)
            for index in (0, 1):
                card = self.page.locator(f'#galleryGrid [data-photo-id="{index + 1}"]')
                icon = card.locator('.info-icon-overlay')
                self.assertEqual(icon.evaluate('el => el.style.opacity'), '1')
                card.tap()
                self.assertTrue(self.page.locator('#viewer').is_visible())
                self.assertEqual(self.page.evaluate('state.selectedIndex'), index)
                self.page.evaluate('closeViewer()')
            self.assertEqual(self.page.evaluate('openedItems'), [0, 1])

    def test_selection_mode_keeps_taps_for_selection(self):
        self.setup_cards()
        self.page.evaluate('setMapperEditMode(true)')
        self.page.locator('#galleryGrid [data-photo-id="1"]').tap()
        self.assertFalse(self.page.locator('#viewer').is_visible())
        self.assertTrue(self.page.evaluate('state.mapperSelectedPhotoIds.has(1)'))

    def test_desktop_still_reveals_info_on_mouse_hover(self):
        self.context.close()
        self.context = self.browser.new_context(viewport={'width': 1280, 'height': 900})
        self.page = self.context.new_page()
        self.page.on('pageerror', lambda error: self.errors.append(str(error)))
        self.page.route('**/*', self.route)
        self.page.goto('https://fjordlens.test/', wait_until='networkidle')
        if self.page.locator('#uiDesignIntroModal').is_visible():
            self.page.locator('#uiDesignIntroLater').click()
        self.page.mouse.move(0, 0)
        self.setup_cards('timeline')
        self.page.mouse.move(0, 0)
        card = self.page.locator('#galleryGrid [data-photo-id="1"]')
        self.assertEqual(card.locator('.info-icon-overlay').evaluate('el => el.style.opacity'), '0')
        card.hover()
        self.assertEqual(card.locator('.info-icon-overlay').evaluate('el => el.style.opacity'), '1')
        card.click()
        self.assertTrue(self.page.locator('#viewer').is_visible())

    def test_viewer_icons_and_original_download_follow_the_current_file(self):
        self.setup_cards('timeline')
        page = self.page
        page.route('**/api/photos/1/original', lambda route: route.fulfill(
            headers={'Content-Disposition': 'attachment; filename="original.heic"'},
            content_type='image/heic', body=b'original bytes'))
        page.evaluate("""() => {
            window.shared = [];
            navigator.canShare = ({files}) => files.length === 1;
            navigator.share = async ({files: [file]}) => {
                shared.push([file.name, file.type, await file.text()]);
            };
            document.getElementById('fjordDesignStylesheet').media = 'all';
            state.currentUser = {role: 'user', allowed_folders: [
                {folder_path: 'uploads/Album', permission: 'edit'},
                {folder_path: 'uploads/Album/Shared', permission: 'upload'},
            ]};
            state.items[0].rel_path = 'uploads/originals/Album/photo.jpg';
            state.items[0].download_url = '/test/converted.jpg';
            state.items[1].rel_path = 'uploads/originals/Album/Shared/video.mp4';
            openViewer(0);
        }""")
        save = page.locator('#viewerOpenOrig')
        self.assertEqual(save.evaluate('el => getComputedStyle(el).pointerEvents'), 'none')
        page.touchscreen.tap(185, 390)
        page.wait_for_function("getComputedStyle(els.viewerOpenOrig).opacity === '1'")
        for control, right, bottom in [('viewerInfoMediaBtn', False, False), ('viewerClose', True, False),
                                       ('viewerDelete', False, True), ('viewerOpenOrig', True, True)]:
            box = page.locator('#' + control).bounding_box()
            self.assertGreaterEqual(min(box['width'], box['height']), 44)
            self.assertTrue(0 < (390 - box['x'] - box['width'] if right else box['x']) <= 24)
            self.assertTrue(0 < (844 - box['y'] - box['height'] if bottom else box['y']) <= 24)
        save.tap()
        page.wait_for_function('shared.length === 1')
        self.assertEqual(page.evaluate('shared[0]'), ['original.heic', 'image/heic', 'original bytes'])
        page.touchscreen.tap(185, 390)
        page.wait_for_function("getComputedStyle(els.viewerOpenOrig).opacity === '0'")
        page.touchscreen.tap(185, 390)
        page.keyboard.press('ArrowRight')
        page.wait_for_function('state.selectedIndex === 1 && !viewerTransitionRunning')
        self.assertFalse(page.locator('#viewerDelete').is_visible())
        self.assertEqual(save.get_attribute('href'), '/api/photos/2/original')
        page.set_viewport_size({'width': 844, 'height': 390})
        self.assertLessEqual(save.bounding_box()['y'] + 48, 390 - 58)
        page.locator('#viewerInfoMediaBtn').tap()
        self.assertTrue(page.locator('#viewerInfo').is_visible())
        page.locator('#viewerClose').tap()
        self.assertFalse(page.locator('#viewer').is_visible())
        self.assertFalse(page.evaluate('isViewerInfoPanelOpen()'))

    def test_viewer_delete_requires_confirmation_and_server_success(self):
        self.setup_cards('timeline')
        page = self.page
        requests = []

        def delete(route):
            requests.append(route.request.post_data_json)
            if len(requests) == 1:
                route.fulfill(status=403, json={'ok': False})
            else:
                route.fulfill(json={'ok': True, 'deleted_ids': [1]})

        page.route('**/api/photos/delete', delete)
        page.route('**/api/photos?*', lambda route: route.fulfill(json={'ok': True, 'items': []}))
        page.evaluate("""() => {
            state.currentUser = {role: 'admin'};
            state.mapperSelectedPhotoIds.add(2);
            openViewer(0);
        }""")
        page.touchscreen.tap(180, 400)
        dialog = page.locator('#viewerDeleteDialog')
        page.locator('#viewerDelete').tap()
        self.assertIn('photo.jpg', dialog.inner_text())
        dialog.locator('button').first.tap()
        self.assertFalse(dialog.is_visible())
        self.assertEqual(requests, [])
        page.locator('#viewerDelete').tap()
        dialog.locator('.danger').tap()
        dialog.locator('[role="alert"]').wait_for(state='visible')
        self.assertTrue(page.locator('#viewer').is_visible())
        self.assertEqual(page.evaluate('state.items[0].id'), 1)
        dialog.locator('.danger').tap()
        page.locator('#viewer').wait_for(state='hidden')
        self.assertEqual(requests, [{'photo_ids': [1]}, {'photo_ids': [1]}])
        self.assertTrue(page.evaluate('state.mapperSelectedPhotoIds.has(2)'))
        self.assertFalse(page.evaluate('state.items.some(item => item.id === 1)'))

    def test_slow_save_reuses_original_and_cancellation_does_not_download(self):
        self.setup_cards('timeline')
        page = self.page
        downloads = []
        calls = []
        page.on('download', lambda download: downloads.append(download))

        def original(route):
            calls.append(route.request.url)
            route.fulfill(headers={'Content-Disposition': 'attachment; filename="original.jpg"'},
                          content_type='image/jpeg', body=self.jpeg)

        page.route('**/api/photos/1/original', original)
        page.evaluate("""() => {
            window.attempts = 0;
            navigator.canShare = () => true;
            navigator.share = async () => {
                if (++attempts === 1) throw new DOMException('Tap expired', 'NotAllowedError');
                throw new DOMException('Cancelled', 'AbortError');
            };
            openViewer(0);
            toggleViewerControls(true);
        }""")
        save = page.locator('#viewerOpenOrig')
        save.tap()
        page.wait_for_function("els.viewerSaveStatus.textContent.includes('igen')")
        save.tap()
        page.wait_for_function('attempts === 2 && !els.viewerSaveStatus.textContent')
        self.assertEqual(len(calls), 1)
        self.assertEqual(downloads, [])
        page.evaluate('navigator.canShare = () => false')
        with page.expect_download() as download:
            save.tap()
        self.assertEqual(download.value.suggested_filename, 'original.jpg')
        self.assertEqual(download.value.path().read_bytes(), self.jpeg)

    def test_missing_original_never_shares_preview_or_login_page(self):
        self.setup_cards('timeline')
        page = self.page
        page.route('**/api/photos/1/original', lambda route: route.fulfill(
            content_type='text/html', body='Login'))
        page.evaluate("""() => {
            window.attempts = 0;
            navigator.canShare = () => true;
            navigator.share = () => { attempts++; };
            openViewer(0);
            toggleViewerControls(true);
        }""")
        page.locator('#viewerOpenOrig').tap()
        page.wait_for_function("els.viewerSaveStatus.textContent.includes('kunne ikke')")
        self.assertEqual(page.evaluate('attempts'), 0)
        page.locator('#viewerClose').tap()
        self.assertEqual(page.locator('#viewerSaveStatus').text_content(), '')
