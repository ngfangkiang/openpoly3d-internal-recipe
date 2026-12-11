// Asset: bar_smartphone | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'bar_smartphone',
    name: 'Flagship Bar Smartphone Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'emissive_screen'],
    sceneTags: ['smartphone', 'mobile', 'electronics', 'product', 'ecommerce', 'showcase', 'saas', 'apple_minimal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_natural', options: ['titanium_natural', 'obsidian_pro', 'cobalt_ceramic', 'desert_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cameraTier: { type: 'select', group: 'structure', default: 'triple_pro', options: ['dual_compact', 'triple_pro'] },
        hasChargingStand: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Natural Titanium Pro',
            values: { colorway: 'titanium_natural', accentColor: '', cameraTier: 'triple_pro', hasChargingStand: true, hasOrbitRing: false, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cobalt Bare',
            values: { colorway: 'cobalt_ceramic', accentColor: '', cameraTier: 'dual_compact', hasChargingStand: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Desert Gold Hero Orbit',
            values: { colorway: 'desert_gold', accentColor: '', cameraTier: 'triple_pro', hasChargingStand: true, hasOrbitRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Obsidian Night Display',
            values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', cameraTier: 'triple_pro', hasChargingStand: true, hasOrbitRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Obsidian Dual Docked',
            values: { colorway: 'obsidian_pro', accentColor: '#FF9E2C', cameraTier: 'dual_compact', hasChargingStand: true, hasOrbitRing: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['wireless_earbuds_case', 'smartwatch_showcase', 'studio_headphones_stand', 'tablet_stylus_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_natural', 'obsidian_pro', 'cobalt_ceramic', 'desert_gold'], 'titanium_natural');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cameraTier = pick(options.cameraTier, ['dual_compact', 'triple_pro'], 'triple_pro');
    const hasChargingStand = options.hasChargingStand !== undefined ? Boolean(options.hasChargingStand) : true;
    const hasOrbitRing = Boolean(options.hasOrbitRing);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cameraTier, hasChargingStand, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        titanium_natural: { frame: '#B8C0C8', back: '#DCE1E6', bezel: '#14171D', stand: '#262B34', accent: '#00E5FF', screenTop: '#1A3B6E', screenBot: '#0F1828' },
        obsidian_pro: { frame: '#3C434E', back: '#242932', bezel: '#101318', stand: '#1F232B', accent: '#00E5FF', screenTop: '#162447', screenBot: '#0C111C' },
        cobalt_ceramic: { frame: '#4A6B9C', back: '#2F6FD6', bezel: '#12161E', stand: '#242C3A', accent: '#7CE8FF', screenTop: '#1B4B8A', screenBot: '#10203B' },
        desert_gold: { frame: '#D4A24C', back: '#E5CFA8', bezel: '#171514', stand: '#2C2622', accent: '#FF9E2C', screenTop: '#5E3A24', screenBot: '#1E1512' }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_natural;
    const glowHex = resolveHex(accentColor, pal.accent);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const isTriple = cameraTier === 'triple_pro';
    const phoneW = 0.54 * S;
    const phoneH = 1.10 * S;
    const phoneD = 0.092 * S;
    const plinthH = 0.12 * S;
    const standLiftY = hasChargingStand ? 0.24 * S : 0;

    const L = strictLayout({
        S,
        phoneW,
        phoneH,
        phoneD,
        screenW: 0.476 * S,
        screenH: 1.036 * S,
        plinthW: 0.68 * S,
        plinthH,
        plinthD: 0.52 * S,
        phoneCenterY: standLiftY + phoneH * 0.5,
        tiltRad: hasChargingStand ? -0.14 : 0,
        camIslandW: (isTriple ? 0.255 : 0.165) * S,
        camIslandH: (isTriple ? 0.265 : 0.255) * S,
        camIslandX: (isTriple ? 0.10 : 0.145) * S,
        camIslandY: phoneH * (isTriple ? 0.315 : 0.32),
        rLensOuter: 0.050 * S,
        rLensInner: 0.036 * S,
        rOrbit: 0.68 * S
    });

    const matFrame = makeMat('mat_phone_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matBack = makeMat('mat_phone_back', 'primary_surface', {
        color: pal.back, roughness: 0.42, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matBezel = makeMat('mat_phone_bezel', 'secondary_trim', {
        color: pal.bezel, roughness: 0.16, metalness: 0.14, hdrClearcoat: 0.70
    });
    const matGlass = makeMat('mat_phone_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.24, transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matStand = makeMat('mat_stand_base', 'secondary_trim', {
        color: pal.stand, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_phone_accent', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_phone_screen_decal', (ctx2d, w, h) => {
        const grad = ctx2d.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, pal.screenTop);
        grad.addColorStop(0.55, '#1B2D4F');
        grad.addColorStop(1, pal.screenBot);
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.fillStyle = 'rgba(255,255,255,0.12)';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.76, h * 0.24, w * 0.36, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = 'rgba(0,229,255,0.14)';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.22, h * 0.56, w * 0.34, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('09:41', 36, 62, 140);

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(w - 94, 40, 48, 22);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w - 90, 44, 34, 14);

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 116px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('09:41', w * 0.5, 240, w - 80);

        ctx2d.fillStyle = 'rgba(255,255,255,0.82)';
        ctx2d.font = '600 30px sans-serif';
        ctx2d.fillText('TUESDAY · DEC 8', w * 0.5, 290, w - 90);

        const drawCard = (x, y, cw, ch, title, value, barColor) => {
            ctx2d.fillStyle = 'rgba(18, 26, 40, 0.72)';
            ctx2d.fillRect(x, y, cw, ch);
            ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.16)';
            ctx2d.lineWidth = 3;
            ctx2d.strokeRect(x, y, cw, ch);
            ctx2d.fillStyle = 'rgba(255,255,255,0.72)';
            ctx2d.font = '600 22px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText(title, x + 22, y + 40, cw - 44);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText(value, x + 22, y + 96, cw - 44);
            ctx2d.fillStyle = barColor;
            ctx2d.fillRect(x + 22, y + ch - 26, cw * 0.58, 10);
        };
        drawCard(40, 360, w - 80, 148, 'BATTERY HEALTH', '98% CHARGED', glowHex);
        drawCard(40, 532, (w - 104) * 0.5, 160, '5G LINK', '1.4 Gbps', '#3FB950');
        drawCard(64 + (w - 104) * 0.5, 532, (w - 104) * 0.5, 160, 'DISPLAY', '120 Hz', '#FF9E2C');

        ctx2d.fillStyle = 'rgba(255,255,255,0.14)';
        ctx2d.fillRect(36, h - 168, w - 72, 112);
        const dockColors = ['#2F6FD6', '#3FB950', '#FF9E2C', '#C93B4B'];
        for (let i = 0; i < 4; i++) {
            ctx2d.fillStyle = dockColors[i];
            ctx2d.fillRect(62 + i * 102, h - 146, 72, 72);
        }
        ctx2d.fillStyle = 'rgba(255,255,255,0.85)';
        ctx2d.fillRect(w * 0.34, h - 30, w * 0.32, 10);
    }, {
        width: 512, height: 1024, transparent: false, roughness: 0.10, metalness: 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.10
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_natural;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_phone_frame) matByName.mat_phone_frame.color.set(p.frame);
        if (matByName.mat_phone_back) matByName.mat_phone_back.color.set(p.back);
        if (matByName.mat_phone_bezel) matByName.mat_phone_bezel.color.set(p.bezel);
        if (matByName.mat_stand_base) matByName.mat_stand_base.color.set(p.stand);
        if (matByName.mat_phone_accent) {
            matByName.mat_phone_accent.color.set(g);
            setDayEmissive(matByName.mat_phone_accent, g, 0.35);
            setNightEmissive(matByName.mat_phone_accent, g, 1.45);
        }
        if (matByName.mat_plaque_decal) {
            setDayEmissive(matByName.mat_plaque_decal, g, 0.28);
            setNightEmissive(matByName.mat_plaque_decal, g, 1.25);
        }
    });

    const phonePivot = markNamedPart(mountPivotAtLocal('phone_pivot', animGroup, [0, L.phoneCenterY, 0], {
        role: 'product_turntable', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const phoneHost = makeOffsetGroup(phonePivot, 'phone_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    const chassis = markNamedPart(makeMesh(
        'phone_chassis_frame',
        makeRoundedBox(L.phoneW, L.phoneH, L.phoneD, 0.072 * S, 3, roleProfile.smoothness),
        matFrame
    ));
    phoneHost.add(chassis);

    const frontBezel = markNamedPart(makeMesh(
        'phone_front_bezel',
        makeRoundedBox(L.phoneW - 0.022 * S, L.phoneH - 0.022 * S, 0.018 * S, 0.058 * S, 3, roleProfile.smoothness),
        matBezel
    ));
    frontBezel.position.set(0, 0, L.phoneD * 0.5 - 0.002 * S);
    phoneHost.add(frontBezel);

    mountSurfaceDecal('phone_oled_screen', frontBezel, matScreenDecal, [L.screenW * 0.94, L.screenH * 0.94], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: phoneHost
    });

    const earpiece = makeMesh('phone_earpiece_grille', makeRoundedBox(0.11 * S, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.4), matStand);
    earpiece.position.set(0, L.phoneH * 0.468, L.phoneD * 0.5 + 0.004 * S);
    const dynamicIsland = makeMesh('phone_dynamic_island', makeRoundedBox(0.145 * S, 0.032 * S, 0.012 * S, 0.014 * S, 2, 2.5), matBezel);
    dynamicIsland.position.set(0, L.phoneH * 0.415, L.phoneD * 0.5 + 0.007 * S);
    const selfieGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 10);
    const selfieLens = makeMesh('phone_selfie_lens', selfieGeo, matGlass, false);
    selfieLens.rotation.x = Math.PI * 0.5;
    selfieLens.position.set(0.044 * S, L.phoneH * 0.415, L.phoneD * 0.5 + 0.010 * S);
    selfieGeo.dispose();
    const statusDotGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const statusDot = makeMesh('phone_status_dot', statusDotGeo, matAccent, false);
    statusDot.position.set(-0.044 * S, L.phoneH * 0.415, L.phoneD * 0.5 + 0.011 * S);
    statusDotGeo.dispose();
    phoneHost.add(earpiece, dynamicIsland, selfieLens, statusDot);

    const backGlass = markNamedPart(makeMesh(
        'phone_back_glass',
        makeRoundedBox(L.phoneW - 0.026 * S, L.phoneH - 0.026 * S, 0.018 * S, 0.056 * S, 3, roleProfile.smoothness),
        matBack
    ));
    backGlass.position.set(0, 0, -L.phoneD * 0.5 + 0.002 * S);
    phoneHost.add(backGlass);

    const magRingGeo = new THREE.TorusGeometry(0.115 * S, 0.009 * S, 8, 24);
    const magRing = makeMesh('phone_magsafe_ring', magRingGeo, matFrame);
    magRing.position.set(0, -0.02 * S, -L.phoneD * 0.5 - 0.006 * S);
    magRingGeo.dispose();
    const magBar = makeMesh('phone_magsafe_align_bar', makeRoundedBox(0.018 * S, 0.056 * S, 0.014 * S, 0.005 * S, 2, 2.4), matFrame);
    magBar.position.set(0, -0.182 * S, -L.phoneD * 0.5 - 0.006 * S);
    phoneHost.add(magRing, magBar);

    const camIsland = markNamedPart(makeMesh(
        'phone_camera_island',
        makeRoundedBox(L.camIslandW, L.camIslandH, 0.030 * S, 0.040 * S, 3, roleProfile.smoothness),
        matBack
    ));
    camIsland.position.set(L.camIslandX, L.camIslandY, -L.phoneD * 0.5 - 0.016 * S);
    const camRim = makeMesh(
        'phone_camera_island_rim',
        makeRoundedBox(L.camIslandW + 0.014 * S, L.camIslandH + 0.014 * S, 0.016 * S, 0.044 * S, 2, 2.5),
        matFrame
    );
    camRim.position.set(L.camIslandX, L.camIslandY, -L.phoneD * 0.5 - 0.010 * S);
    phoneHost.add(camIsland, camRim);

    const lensCoords = isTriple
        ? [
            [L.camIslandX + 0.056 * S, L.camIslandY + 0.062 * S, 'wide'],
            [L.camIslandX + 0.056 * S, L.camIslandY - 0.062 * S, 'ultra'],
            [L.camIslandX - 0.056 * S, L.camIslandY, 'tele']
        ]
        : [
            [L.camIslandX + 0.020 * S, L.camIslandY + 0.060 * S, 'wide'],
            [L.camIslandX + 0.020 * S, L.camIslandY - 0.060 * S, 'ultra']
        ];

    const lensRingGeo = new THREE.TorusGeometry(L.rLensOuter, 0.009 * S, 8, 20);
    const lensBarrelGeo = new THREE.CylinderGeometry(L.rLensOuter * 0.94, L.rLensOuter * 0.98, 0.024 * S, 16);
    const lensGlassGeo = new THREE.SphereGeometry(L.rLensInner, 14, 10);
    for (const [lx, ly, tag] of lensCoords) {
        const barrel = makeMesh(`phone_lens_barrel_${tag}`, lensBarrelGeo, matBezel);
        barrel.rotation.x = Math.PI * 0.5;
        barrel.position.set(lx, ly, -L.phoneD * 0.5 - 0.032 * S);
        const ring = makeMesh(`phone_lens_ring_${tag}`, lensRingGeo, matFrame);
        ring.position.set(lx, ly, -L.phoneD * 0.5 - 0.040 * S);
        const glass = makeMesh(`phone_lens_glass_${tag}`, lensGlassGeo, matGlass, false);
        glass.scale.set(1, 1, 0.32);
        glass.position.set(lx, ly, -L.phoneD * 0.5 - 0.039 * S);
        phoneHost.add(barrel, ring, glass);
    }
    lensRingGeo.dispose();
    lensBarrelGeo.dispose();
    lensGlassGeo.dispose();

    const flashGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.016 * S, 10);
    const flash = makeMesh('phone_led_flash', flashGeo, matAccent, false);
    flash.rotation.x = Math.PI * 0.5;
    flash.position.set(L.camIslandX - (isTriple ? 0.056 : 0.044) * S, L.camIslandY + 0.082 * S, -L.phoneD * 0.5 - 0.026 * S);
    flashGeo.dispose();

    const micGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.016 * S, 8);
    const mic = makeMesh('phone_rear_mic', micGeo, matBezel);
    mic.rotation.x = Math.PI * 0.5;
    mic.position.set(L.camIslandX - (isTriple ? 0.056 : 0.044) * S, L.camIslandY - 0.082 * S, -L.phoneD * 0.5 - 0.026 * S);
    micGeo.dispose();
    phoneHost.add(flash, mic);

    if (isTriple) {
        const lidarGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.016 * S, 12);
        const lidar = makeMesh('phone_lidar_scanner', lidarGeo, matBezel);
        lidar.rotation.x = Math.PI * 0.5;
        lidar.position.set(L.camIslandX - 0.056 * S, L.camIslandY - 0.084 * S, -L.phoneD * 0.5 - 0.026 * S);
        lidarGeo.dispose();
        mic.position.x = L.camIslandX - 0.014 * S;
        phoneHost.add(lidar);
    }

    const powerBtn = makeMesh('phone_btn_power', makeRoundedBox(0.022 * S, 0.135 * S, 0.026 * S, 0.007 * S, 2, 2.4), matFrame);
    powerBtn.position.set(-L.phoneW * 0.5 - 0.004 * S, 0.10 * S, 0);
    const actionBtn = makeMesh('phone_btn_action', makeRoundedBox(0.022 * S, 0.046 * S, 0.026 * S, 0.007 * S, 2, 2.4), matFrame);
    actionBtn.position.set(L.phoneW * 0.5 + 0.004 * S, 0.275 * S, 0);
    const volUpBtn = makeMesh('phone_btn_vol_up', makeRoundedBox(0.022 * S, 0.082 * S, 0.026 * S, 0.007 * S, 2, 2.4), matFrame);
    volUpBtn.position.set(L.phoneW * 0.5 + 0.004 * S, 0.175 * S, 0);
    const volDownBtn = makeMesh('phone_btn_vol_down', makeRoundedBox(0.022 * S, 0.082 * S, 0.026 * S, 0.007 * S, 2, 2.4), matFrame);
    volDownBtn.position.set(L.phoneW * 0.5 + 0.004 * S, 0.070 * S, 0);
    const simTray = makeMesh('phone_sim_tray', makeRoundedBox(0.014 * S, 0.105 * S, 0.032 * S, 0.004 * S, 2, 2.4), matStand);
    simTray.position.set(-L.phoneW * 0.5 + 0.001 * S, -0.22 * S, 0);
    phoneHost.add(powerBtn, actionBtn, volUpBtn, volDownBtn, simTray);

    const antGeo = makeRoundedBox(0.014 * S, 0.014 * S, L.phoneD * 0.72, 0.003 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const band = makeMesh(`phone_antenna_band_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, antGeo, matStand);
            band.position.set(sx * (L.phoneW * 0.5 - 0.002 * S), sy * (L.phoneH * 0.39), 0);
            phoneHost.add(band);
        }
    }
    antGeo.dispose();

    const usbcPort = makeMesh('phone_usbc_port', makeRoundedBox(0.074 * S, 0.016 * S, 0.028 * S, 0.006 * S, 2, 2.4), matBezel);
    usbcPort.position.set(0, -L.phoneH * 0.5 + 0.003 * S, 0);
    const spkGeo = makeRoundedBox(0.088 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    const spkL = makeMesh('phone_speaker_grille_l', spkGeo, matStand);
    spkL.position.set(0.135 * S, -L.phoneH * 0.5 + 0.003 * S, 0);
    const spkR = makeMesh('phone_speaker_grille_r', spkGeo, matStand);
    spkR.position.set(-0.135 * S, -L.phoneH * 0.5 + 0.003 * S, 0);
    spkGeo.dispose();
    phoneHost.add(usbcPort, spkL, spkR);

    if (hasChargingStand) {
        const standBase = markNamedPart(makeMesh(
            'stand_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, roleProfile.smoothness),
            matStand
        ));
        standBase.position.set(0, L.plinthH * 0.5, -0.02 * S);
        animGroup.add(standBase);

        const standTrim = makeMesh(
            'stand_plinth_trim',
            makeRoundedBox(L.plinthW - 0.044 * S, 0.018 * S, L.plinthD - 0.044 * S, 0.022 * S, 2, 2.5),
            matFrame
        );
        standTrim.position.set(0, L.plinthH + 0.004 * S, -0.02 * S);
        const dockLed = makeMesh(
            'stand_charging_led',
            makeRoundedBox(0.22 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.4),
            matAccent,
            false
        );
        dockLed.position.set(0, L.plinthH + 0.013 * S, L.plinthD * 0.5 - 0.085 * S);
        animGroup.add(standTrim, dockLed);

        const footGeo = makeRoundedBox(0.10 * S, 0.024 * S, 0.10 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFrame);
                foot.position.set(sx * (L.plinthW * 0.38), 0.012 * S, -0.02 * S + sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'stand_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.088 * S, 0.040 * S, 0.010 * S, 2, 2.6),
            matFrame
        ));
        mountOnBounds(plaqueHousing, standBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 40px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText(isTriple ? 'PRO 5G · OLED' : 'AIR 5G · OLED', 36, 76, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(36, 104, w * 0.42, 14);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('stand_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const ly = -0.02 * S;
        const lz = -L.phoneD * 0.5 - 0.026 * S;
        const cosT = Math.cos(L.tiltRad);
        const sinT = Math.sin(L.tiltRad);
        const puckY = L.phoneCenterY + ly * cosT - lz * sinT;
        const puckZ = ly * sinT + lz * cosT;

        const puckGeo = new THREE.CylinderGeometry(0.140 * S, 0.146 * S, 0.036 * S, 20);
        const puck = markNamedPart(makeMesh('stand_magsafe_puck', puckGeo, matStand));
        puck.rotation.x = Math.PI * 0.5 + L.tiltRad;
        puck.position.set(0, puckY, puckZ);
        puckGeo.dispose();

        const puckRimGeo = new THREE.TorusGeometry(0.142 * S, 0.009 * S, 8, 24);
        const puckRim = makeMesh('stand_magsafe_puck_rim', puckRimGeo, matFrame);
        puckRim.rotation.x = L.tiltRad;
        puckRim.position.set(0, puckY, puckZ);
        puckRimGeo.dispose();
        animGroup.add(puck, puckRim);

        makeStrutBetween(
            'stand_neck_strut',
            [0, L.plinthH * 0.85, -0.15 * S],
            [0, puckY, puckZ - 0.010 * S],
            [0.044 * S, 0.034 * S],
            matFrame,
            { embed: 0.024 * S, radialSeg: 12, parent: animGroup }
        );

        addAutoCollider(standBase, { name: 'col_charging_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.phoneCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.015 * S, 8, 28);
        const ringMesh = makeMesh('showcase_orbit_ring', ringGeo, matFrame);
        ringMesh.rotation.set(0.42, 0, 0.28);
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
        for (const sgn of [-1, 1]) {
            const bead = makeMesh(`showcase_orbit_bead_${sgn > 0 ? 'l' : 'r'}`, beadGeo, matAccent, false);
            bead.position.set(sgn * L.rOrbit, 0, 0);
            ringMesh.add(bead);
        }
        beadGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.phoneCenterY + L.phoneH * 0.5 + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(phoneHost, { name: 'col_smartphone_body', type: 'box', parentNode: phoneHost, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}