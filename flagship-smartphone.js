// Asset: flagship_smartphone | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Web3D flagship smartphone showcase with OLED UI decal, triple-lens camera island,
// inductive charging pedestal, and optional orbital signal ring.

export const meta = {
    id: 'flagship_smartphone',
    name: 'Flagship Smartphone Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'orbital_icon'],
    sceneTags: ['smartphone', 'mobile', 'ecommerce', 'electronics', 'product', 'showcase', 'saas'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_silver', options: ['titanium_silver', 'obsidian_pro', 'desert_gold', 'cobalt_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.16, min: 0.14, max: 0.22, step: 0.02 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titanium Pro Showcase', values: { colorway: 'titanium_silver', accentColor: '', extrudeDepth: 0.16, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floating Obsidian Handset', values: { colorway: 'obsidian_pro', accentColor: '', extrudeDepth: 0.14, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Desert Gold Edition', values: { colorway: 'desert_gold', accentColor: '', extrudeDepth: 0.22, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night OLED Display', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', extrudeDepth: 0.16, hasPedestal: true, hasOrbitRing: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Orbital Float', values: { colorway: 'cobalt_blue', accentColor: '#FF9E2C', extrudeDepth: 0.18, hasPedestal: false, hasOrbitRing: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wireless_earbuds_case', 'smartwatch_showcase', 'ultrabook_laptop_stand', 'desk_charging_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_silver', 'obsidian_pro', 'desert_gold', 'cobalt_blue'], 'titanium_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.22, 0.16);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        titanium_silver: { frame: '#C8D0D8', back: '#DFE5EC', metal: '#9AA4B0', plinth: '#232832', glow: '#00E5FF', uiAccent: '#2F6FD6' },
        obsidian_pro: { frame: '#2E3440', back: '#3B4252', metal: '#586272', plinth: '#1B1F27', glow: '#00E5FF', uiAccent: '#38BDF8' },
        desert_gold: { frame: '#D4A86A', back: '#E8D5BA', metal: '#B88946', plinth: '#2A231E', glow: '#FF9E2C', uiAccent: '#D97706' },
        cobalt_blue: { frame: '#2F5FA8', back: '#4576C2', metal: '#78A2E0', plinth: '#1E2738', glow: '#38BDF8', uiAccent: '#3B82F6' }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH: 0.13 * S,
        plinthD: 0.56 * S,
        phoneW: 0.54 * S,
        phoneH: 0.96 * S,
        phoneD: extrudeDepth * S,
        phoneY: hasPedestal ? (0.13 + 0.14 + 0.48) * S : 0,
        islandW: 0.23 * S,
        islandH: 0.24 * S,
        islandD: 0.032 * S,
        rLensOuter: 0.044 * S,
        rLensInner: 0.030 * S,
        rOrbit: 0.62 * S
    });

    const matFrame = makeMat('mat_phone_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matBackGlass = makeMat('mat_phone_back', 'secondary_trim', {
        color: pal.back, roughness: 0.46, metalness: 0.08, hdrClearcoat: 0.55
    });
    const matMetal = makeMat('mat_phone_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matDarkTrim = makeMat('mat_phone_dark_trim', 'secondary_trim', {
        color: '#141820', roughness: 0.34, metalness: 0.28
    });
    const matPlinth = makeMat('mat_phone_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matLensCore = makeMat('mat_phone_lens_core', 'metal_hardware', {
        color: '#0D1321', roughness: 0.12, metalness: 0.44
    });
    const matGlass = makeMat('mat_phone_glass', 'glass_clear', {
        color: '#9FD8F5', roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_phone_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_phone_frame) matByName.mat_phone_frame.color.set(p.frame);
        if (matByName.mat_phone_back) matByName.mat_phone_back.color.set(p.back);
        if (matByName.mat_phone_metal) matByName.mat_phone_metal.color.set(p.metal);
        if (matByName.mat_phone_plinth) matByName.mat_phone_plinth.color.set(p.plinth);
        if (matByName.mat_phone_glow) {
            matByName.mat_phone_glow.color.set(g);
            setDayEmissive(matByName.mat_phone_glow, g, 0.32);
            setNightEmissive(matByName.mat_phone_glow, g, 1.45);
        }
    });

    // Primary Smartphone Chassis
    const phoneFrame = markNamedPart(makeMesh(
        'phone_chassis_frame',
        makeRoundedBox(L.phoneW, L.phoneH, L.phoneD, 0.068 * S, 3, 2.6),
        matFrame
    ));
    phoneFrame.position.set(0, L.phoneY, 0);
    animGroup.add(phoneFrame);

    // Front OLED Recessed Bezel & Full-Bleed UI Screen Decal
    const frontBezel = markNamedPart(makeMesh(
        'phone_front_bezel',
        makeRecessedPanel(L.phoneW * 0.90, L.phoneH * 0.93, 0.026 * S, 0.022 * S, 0.012 * S, 0.005 * S),
        matDarkTrim
    ));
    frontBezel.position.set(0, L.phoneY, L.phoneD * 0.5 - 0.006 * S);
    animGroup.add(frontBezel);

    const matScreen = makeCanvasDecal('mat_phone_screen_ui', (ctx2d, w, h) => {
        const grad = ctx2d.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#0B1324');
        grad.addColorStop(0.55, '#132342');
        grad.addColorStop(1, '#0A101D');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        // Soft ambient wallpaper orb
        const rad = ctx2d.createRadialGradient(w * 0.5, h * 0.36, 20, w * 0.5, h * 0.36, w * 0.52);
        rad.addColorStop(0, glowHex);
        rad.addColorStop(0.45, pal.uiAccent);
        rad.addColorStop(1, 'rgba(11,19,36,0)');
        ctx2d.globalAlpha = 0.42;
        ctx2d.fillStyle = rad;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.globalAlpha = 1.0;

        // Status bar
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('09:41', 36, 54, 110);
        ctx2d.fillText('5G', w - 108, 54, 70);

        // Lock / Hero Clock
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 112px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('09:41', w * 0.5, h * 0.25, w - 80);
        ctx2d.fillStyle = '#CBD5E1';
        ctx2d.font = '600 28px sans-serif';
        ctx2d.fillText('MONDAY · PRO OS', w * 0.5, h * 0.30, w - 96);

        // Telemetry / Weather Widget Card
        ctx2d.textAlign = 'left';
        ctx2d.fillStyle = 'rgba(255,255,255,0.12)';
        ctx2d.fillRect(42, h * 0.36, w - 84, h * 0.19);
        ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(42, h * 0.36, w - 84, h * 0.19);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('SYSTEM TELEMETRY', 66, h * 0.415, w - 132);
        const bars = [0.55, 0.82, 0.64, 0.92, 0.74, 0.88];
        for (let i = 0; i < bars.length; i++) {
            const bx = 68 + i * 62;
            const bh = bars[i] * 78;
            ctx2d.fillStyle = i % 2 === 0 ? glowHex : '#FFFFFF';
            ctx2d.fillRect(bx, h * 0.525 - bh, 38, bh);
        }

        // App icon grid (2 rows x 4 cols)
        const appCols = ['#38BDF8', '#34D399', '#F59E0B', '#F472B6', '#818CF8', '#22D3EE', '#FB7185', '#A78BFA'];
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 4; c++) {
                ctx2d.fillStyle = appCols[r * 4 + c];
                ctx2d.fillRect(52 + c * 108, h * 0.60 + r * 106, 78, 78);
            }
        }

        // Bottom dock & home indicator
        ctx2d.fillStyle = 'rgba(255,255,255,0.14)';
        ctx2d.fillRect(38, h * 0.84, w - 76, 86);
        for (let c = 0; c < 4; c++) {
            ctx2d.fillStyle = appCols[(c + 2) % appCols.length];
            ctx2d.fillRect(62 + c * 102, h * 0.855, 62, 62);
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.fillRect(w * 0.34, h - 28, w * 0.32, 8);
    }, {
        width: 512, height: 896, transparent: false, roughness: 0.14, metalness: 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
    });
    mountSurfaceDecal('phone_screen_decal', frontBezel, matScreen, [L.phoneW * 0.82, L.phoneH * 0.86], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Dynamic Island & Top Earpiece Grille
    const dynamicIsland = makeMesh('phone_dynamic_island', makeRoundedBox(0.14 * S, 0.036 * S, 0.014 * S, 0.014 * S, 2, 2.5), matDarkTrim);
    dynamicIsland.position.set(0, L.phoneY + L.phoneH * 0.39, L.phoneD * 0.5 + 0.006 * S);
    const earpiece = makeMesh('phone_earpiece_grille', makeRoundedBox(0.095 * S, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.4), matMetal);
    earpiece.position.set(0, L.phoneY + L.phoneH * 0.455, L.phoneD * 0.5 + 0.003 * S);
    animGroup.add(dynamicIsland, earpiece);

    // Rear Frosted Glass Panel (stepped proud cleanly to avoid Z-fighting)
    const rearPanel = markNamedPart(makeMesh(
        'phone_rear_panel',
        makeRoundedBox(L.phoneW * 0.90, L.phoneH * 0.93, 0.018 * S, 0.048 * S, 3, 2.6),
        matBackGlass
    ));
    rearPanel.position.set(0, L.phoneY, -L.phoneD * 0.5 - 0.002 * S);
    animGroup.add(rearPanel);

    // Rear Triple-Lens Pro Camera Island (Upper-Right in back view => +X on -Z face)
    const islandX = L.phoneW * 0.21;
    const islandY = L.phoneY + L.phoneH * 0.295;
    const islandZ = -L.phoneD * 0.5 - 0.018 * S;
    const cameraIsland = markNamedPart(makeMesh(
        'phone_camera_island',
        makeRoundedBox(L.islandW, L.islandH, L.islandD, 0.038 * S, 3, 2.6),
        matFrame
    ));
    cameraIsland.position.set(islandX, islandY, islandZ);
    animGroup.add(cameraIsland);

    const lensRingGeo = makeLatheProfile([
        [0, -0.010 * S],
        [L.rLensOuter, -0.010 * S],
        [L.rLensOuter, 0.012 * S],
        [L.rLensOuter * 0.86, 0.018 * S],
        [L.rLensInner, 0.018 * S],
        [L.rLensInner, 0.006 * S],
        [0, 0.006 * S]
    ], 20);
    const lensCoreGeo = new THREE.CylinderGeometry(L.rLensInner * 0.94, L.rLensInner * 0.94, 0.016 * S, 16);
    const lensGlassGeo = new THREE.SphereGeometry(L.rLensInner * 0.90, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.45);
    const lensOffsets = [
        [0.052 * S, 0.056 * S],
        [0.052 * S, -0.056 * S],
        [-0.048 * S, 0.0]
    ];
    for (let i = 0; i < lensOffsets.length; i++) {
        const [lx, ly] = lensOffsets[i];
        const lz = islandZ - L.islandD * 0.5;
        const ring = makeMesh(`phone_lens_ring_${i + 1}`, lensRingGeo, matMetal);
        ring.rotation.x = -Math.PI * 0.5;
        ring.position.set(islandX + lx, islandY + ly, lz);
        const core = makeMesh(`phone_lens_core_${i + 1}`, lensCoreGeo, matLensCore);
        core.rotation.x = -Math.PI * 0.5;
        core.position.set(islandX + lx, islandY + ly, lz - 0.006 * S);
        const glass = makeMesh(`phone_lens_glass_${i + 1}`, lensGlassGeo, matGlass, false);
        glass.rotation.x = -Math.PI * 0.5;
        glass.position.set(islandX + lx, islandY + ly, lz - 0.010 * S);
        animGroup.add(ring, core, glass);
    }
    lensRingGeo.dispose();
    lensCoreGeo.dispose();
    lensGlassGeo.dispose();

    // LiDAR Scanner & TrueTone Flash on Camera Island
    const lidar = makeMesh('phone_lidar_scanner', new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.014 * S, 12), matLensCore);
    lidar.rotation.x = -Math.PI * 0.5;
    lidar.position.set(islandX - 0.052 * S, islandY - 0.068 * S, islandZ - L.islandD * 0.5 - 0.002 * S);
    const flash = makeMesh('phone_flash_led', new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.014 * S, 12), matGlow, false);
    flash.rotation.x = -Math.PI * 0.5;
    flash.position.set(islandX - 0.052 * S, islandY + 0.068 * S, islandZ - L.islandD * 0.5 - 0.002 * S);
    animGroup.add(lidar, flash);

    // Rear MagSafe Inductive Alignment Ring & Bar
    const magRingGeo = new THREE.TorusGeometry(0.115 * S, 0.009 * S, 8, 28);
    const magRing = makeMesh('phone_magsafe_ring', magRingGeo, matMetal);
    magRing.position.set(0, L.phoneY - 0.05 * S, -L.phoneD * 0.5 - 0.011 * S);
    const magBar = makeMesh('phone_magsafe_bar', makeRoundedBox(0.018 * S, 0.058 * S, 0.012 * S, 0.005 * S, 2, 2.4), matMetal);
    magBar.position.set(0, L.phoneY - 0.215 * S, -L.phoneD * 0.5 - 0.011 * S);
    animGroup.add(magRing, magBar);
    magRingGeo.dispose();

    // Tactile Side Hardware Buttons (+X Left Edge: Action + Vol Up/Down; -X Right Edge: Power + SIM)
    const actionBtn = makeMesh('phone_action_btn', makeRoundedBox(0.024 * S, 0.048 * S, 0.036 * S, 0.008 * S, 2, 2.5), matMetal);
    actionBtn.position.set(L.phoneW * 0.5 + 0.004 * S, L.phoneY + L.phoneH * 0.28, 0);
    const volUpBtn = makeMesh('phone_vol_up_btn', makeRoundedBox(0.024 * S, 0.082 * S, 0.036 * S, 0.008 * S, 2, 2.5), matMetal);
    volUpBtn.position.set(L.phoneW * 0.5 + 0.004 * S, L.phoneY + L.phoneH * 0.16, 0);
    const volDownBtn = makeMesh('phone_vol_down_btn', makeRoundedBox(0.024 * S, 0.082 * S, 0.036 * S, 0.008 * S, 2, 2.5), matMetal);
    volDownBtn.position.set(L.phoneW * 0.5 + 0.004 * S, L.phoneY + L.phoneH * 0.04, 0);
    const powerBtn = makeMesh('phone_power_btn', makeRoundedBox(0.026 * S, 0.125 * S, 0.038 * S, 0.009 * S, 2, 2.5), matMetal);
    powerBtn.position.set(-L.phoneW * 0.5 - 0.004 * S, L.phoneY + L.phoneH * 0.14, 0);
    const simTray = makeMesh('phone_sim_tray', makeRoundedBox(0.016 * S, 0.095 * S, 0.030 * S, 0.005 * S, 2, 2.4), matDarkTrim);
    simTray.position.set(-L.phoneW * 0.5 - 0.001 * S, L.phoneY - L.phoneH * 0.14, 0);
    animGroup.add(actionBtn, volUpBtn, volDownBtn, powerBtn, simTray);

    // Bottom USB-C Port & Stereo Speaker Grilles
    const usbcPort = makeMesh('phone_usbc_port', makeRoundedBox(0.084 * S, 0.018 * S, 0.032 * S, 0.006 * S, 2, 2.4), matDarkTrim);
    usbcPort.position.set(0, L.phoneY - L.phoneH * 0.5 - 0.001 * S, 0);
    const spkL = makeMesh('phone_speaker_grill_l', makeRoundedBox(0.095 * S, 0.016 * S, 0.024 * S, 0.005 * S, 2, 2.4), matDarkTrim);
    spkL.position.set(0.14 * S, L.phoneY - L.phoneH * 0.5 - 0.001 * S, 0);
    const spkR = makeMesh('phone_speaker_grill_r', makeRoundedBox(0.095 * S, 0.016 * S, 0.024 * S, 0.005 * S, 2, 2.4), matDarkTrim);
    spkR.position.set(-0.14 * S, L.phoneY - L.phoneH * 0.5 - 0.001 * S, 0);
    animGroup.add(usbcPort, spkL, spkR);

    // Top Edge 5G Antenna Accent Band
    const topBand = makeMesh('phone_top_antenna_band', makeRoundedBox(0.14 * S, 0.016 * S, 0.042 * S, 0.005 * S, 2, 2.4), matDarkTrim);
    topBand.position.set(0, L.phoneY + L.phoneH * 0.5 + 0.001 * S, 0);
    animGroup.add(topBand);

    // Core Pivot (Localized Wireless Signal / Energy Core Emblem above Top Edge)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.phoneY + L.phoneH * 0.5 + 0.11 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh('phone_signal_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0))), matGlow, false);
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    // Optional Weighted Inductive Charging Pedestal & Spec Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Top inductive pad ring & charging stand cradle
        const padRing = makeMesh('showcase_charging_pad', new THREE.TorusGeometry(0.18 * S, 0.012 * S, 8, 28), matGlow, false);
        padRing.rotation.x = Math.PI * 0.5;
        padRing.position.set(0, L.plinthH + 0.005 * S, 0);
        const cradleStem = markNamedPart(makeMesh(
            'showcase_cradle_stem',
            makeRoundedBox(0.18 * S, 0.24 * S, 0.10 * S, 0.022 * S, 2, roleProfile.smoothness),
            matMetal
        ));
        cradleStem.position.set(0, L.plinthH + 0.10 * S, -0.04 * S);
        const cradleLip = makeMesh(
            'showcase_cradle_lip',
            makeRoundedBox(0.30 * S, 0.048 * S, L.phoneD + 0.055 * S, 0.014 * S, 2, roleProfile.smoothness),
            matMetal
        );
        cradleLip.position.set(0, L.phoneY - L.phoneH * 0.5 + 0.006 * S, 0);
        animGroup.add(padRing, cradleStem, cradleLip);

        // Front Spec Plaque mounted via mountOnBounds + mountSurfaceDecal
        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.088 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_phone_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.fillText('FLAGSHIP PRO', 36, 76, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 28px sans-serif';
            ctx2d.fillText('TITANIUM · 5G OLED', 36, 122, w - 72);
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // Optional Orbital Signal Ring
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.phoneY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.016 * S, 8, 32);
        const orbitRing = makeMesh('showcase_orbit_ring', ringGeo, matMetal, false);
        orbitRing.rotation.set(1.18, 0, 0.34);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        ringGeo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
        for (const sx of [-1, 1]) {
            const orbNode = makeMesh(`showcase_orbit_node_${sx > 0 ? 'l' : 'r'}`, nodeGeo, matGlow, false);
            orbNode.position.set(sx * L.rOrbit * 0.94, sx * 0.21 * S, 0);
            orbNode.userData.allowFloat = true;
            ringPivot.add(orbNode);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.phoneY + L.phoneH * 0.5 + 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_smartphone_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}