// Asset: mirrorless_camera_body | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Mirrorless Camera Body showcase with detachable 50mm f/1.4 prime lens, exposed CMOS sensor mode, EVF, rear live-view LCD & studio plinth.

export const meta = {
    id: 'mirrorless_camera_body',
    name: 'Mirrorless Camera Body',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'ecommerce_hero'],
    sceneTags: ['camera', 'mirrorless', 'photography', 'ecommerce', 'product', 'tech', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'graphite_pro', options: ['graphite_pro', 'silver_heritage', 'titanium_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        hasLensAttached: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Graphite Pro + 50mm Prime',
            values: { colorway: 'graphite_pro', accentColor: '', bodyWidth: 1.0, hasLensAttached: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Silver Body-Only (CMOS)',
            values: { colorway: 'silver_heritage', accentColor: '', bodyWidth: 0.88, hasLensAttached: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Titanium Studio Edition',
            values: { colorway: 'titanium_bronze', accentColor: '', bodyWidth: 1.16, hasLensAttached: true, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Studio Live-View',
            values: { colorway: 'graphite_pro', accentColor: '#FF3B6B', bodyWidth: 1.04, hasLensAttached: true, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Heritage Rangefinder Kit',
            values: { colorway: 'silver_heritage', accentColor: '#D4A24C', bodyWidth: 0.96, hasLensAttached: true, hasPedestal: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['telephoto_prime_lens', 'studio_key_light_panel', 'wireless_anc_headphones', 'carbon_travel_tripod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['graphite_pro', 'silver_heritage', 'titanium_bronze'], 'graphite_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.88, 1.16, 1.0);
    const hasLensAttached = options.hasLensAttached !== undefined ? Boolean(options.hasLensAttached) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyWidth, hasLensAttached, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        graphite_pro: {
            body: '#323740',
            grip: '#1E2228',
            metal: '#B8C4D0',
            darkTrim: '#232830',
            plinth: '#22262E',
            accent: '#E03C4B',
            hud: '#00E5FF'
        },
        silver_heritage: {
            body: '#C8D0D8',
            grip: '#262423',
            metal: '#DCE4EC',
            darkTrim: '#2B3038',
            plinth: '#282C34',
            accent: '#D4A24C',
            hud: '#3FB950'
        },
        titanium_bronze: {
            body: '#6E665E',
            grip: '#34261E',
            metal: '#D4A24C',
            darkTrim: '#2A2624',
            plinth: '#24201E',
            accent: '#FF9E2C',
            hud: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.graphite_pro;
    const accentHex = resolveHex(accentColor, pal.accent);
    const hudHex = resolveHex(accentColor, pal.hud);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.14 * S : 0;
    const camW = 0.96 * S * bodyWidth;
    const camH = 0.60 * S;
    const camD = 0.34 * S;
    const camBaseY = hasPedestal ? plinthH + 0.026 * S : 0.022 * S;
    const camCenterY = camBaseY + camH * 0.5;
    const evfW = 0.34 * S;
    const evfH = 0.17 * S;
    const evfD = 0.32 * S;
    const evfY = camBaseY + camH + evfH * 0.5 - 0.022 * S;
    const evfZ = -0.015 * S;

    const L = strictLayout({
        S,
        bodyWidth,
        hasLensAttached,
        hasPedestal,
        plinthW: Math.max(1.24 * S, camW + 0.28 * S),
        plinthH,
        plinthD: 0.88 * S,
        camW,
        camH,
        camD,
        camBaseY,
        camCenterY,
        topDeckH: camH * 0.24,
        basePlateH: 0.056 * S,
        midBodyH: camH * 0.72,
        evfW,
        evfH,
        evfD,
        evfY,
        evfZ,
        lensX: 0.068 * S * bodyWidth,
        lensY: camCenterY - 0.016 * S,
        mountFrontZ: camD * 0.5,
        rMount: 0.212 * S,
        rLensBarrel: 0.224 * S,
        rFocusRing: 0.236 * S,
        rModeDial: 0.070 * S,
        rExpDial: 0.054 * S,
        rShutter: 0.036 * S,
        rRearWheel: 0.066 * S,
        rButton: 0.020 * S
    });

    const matBody = makeMat('mat_cam_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matGrip = makeMat('mat_cam_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'leather'
    });
    const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkTrim = makeMat('mat_cam_dark_trim', 'secondary_trim', {
        color: pal.darkTrim, roughness: 0.74, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matPlinth = makeMat('mat_cam_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matSensor = makeMat('mat_cam_sensor', 'glass_clear', {
        color: '#1E4A6E', roughness: 0.10, metalness: 0.45, hdrMetalness: 0.75,
        emissive: '#0B243B', emissiveIntensity: 0.18
    });
    const matAccent = makeMat('mat_cam_accent', 'emissive_core', {
        color: accentHex, roughness: 0.16, metalness: 0.10,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.graphite_pro;
        const aHex = rHex(applied.accentColor, p.accent);
        const hHex = rHex(applied.accentColor, p.hud);
        if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
        if (matByName.mat_cam_grip) matByName.mat_cam_grip.color.set(p.grip);
        if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
        if (matByName.mat_cam_dark_trim) matByName.mat_cam_dark_trim.color.set(p.darkTrim);
        if (matByName.mat_cam_plinth) matByName.mat_cam_plinth.color.set(p.plinth);
        if (matByName.mat_cam_accent) {
            matByName.mat_cam_accent.color.set(aHex);
            setDayEmissive(matByName.mat_cam_accent, aHex, 0.22);
            setNightEmissive(matByName.mat_cam_accent, aHex, 1.45);
        }
        if (matByName.mat_cam_plaque_decal) {
            setDayEmissive(matByName.mat_cam_plaque_decal, hHex, 0.18);
            setNightEmissive(matByName.mat_cam_plaque_decal, hHex, 1.15);
        }
        if (matByName.mat_cam_rear_lcd) {
            setDayEmissive(matByName.mat_cam_rear_lcd, hHex, 0.28);
            setNightEmissive(matByName.mat_cam_rear_lcd, hHex, 1.20);
        }
        if (matByName.mat_cam_top_oled) {
            setDayEmissive(matByName.mat_cam_top_oled, hHex, 0.25);
            setNightEmissive(matByName.mat_cam_top_oled, hHex, 1.15);
        }
    });

    // ---- 1. Optional Studio Showcase Pedestal ----
    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'cam_showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const pFootGeo = makeRoundedBox(0.12 * S, 0.026 * S, 0.12 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pFoot = makeMesh(`cam_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFootGeo, matMetal);
                pFoot.position.set(sx * (L.plinthW * 0.41), 0.013 * S, sz * (L.plinthD * 0.39));
                animGroup.add(pFoot);
            }
        }
        pFootGeo.dispose();

        const cradleTrim = markNamedPart(makeMesh(
            'cam_plinth_cradle',
            makeRoundedBox(L.plinthW * 0.88, 0.024 * S, L.plinthD * 0.82, 0.012 * S, 2, 2.5),
            matMetal
        ));
        cradleTrim.position.set(0, L.plinthH + 0.004 * S, 0);
        animGroup.add(cradleTrim);

        const plaqueHousing = markNamedPart(makeMesh(
            'cam_plaque_bezel',
            makeRoundedBox(0.40 * S, 0.088 * S, 0.040 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_cam_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F141C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = hudHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('OP3D M1 · MIRRORLESS', 32, 68, w - 64);
            ctx2d.fillStyle = hudHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText(L.hasLensAttached ? 'FULL-FRAME · 50MM F/1.4' : 'FULL-FRAME · 45MP CMOS', 32, 114, w - 64);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: hudHex, dayEmissiveIntensity: 0.18,
            nightEmissive: hudHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('cam_plaque_face', plaqueHousing, matPlaque, [0.35 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // ---- 2. Main Camera Chassis (3-Tier Sandwich: Baseplate + Leatherette Mid + Magnesium Top Deck) ----
    const basePlate = markNamedPart(makeMesh(
        'cam_base_plate',
        makeRoundedBox(L.camW + 0.012 * S, L.basePlateH, L.camD + 0.012 * S, 0.018 * S, 2, 2.5),
        matBody
    ));
    basePlate.position.set(0, L.camBaseY + L.basePlateH * 0.5, 0);

    const midChassis = markNamedPart(makeMesh(
        'cam_mid_chassis',
        makeRoundedBox(L.camW, L.midBodyH, L.camD, 0.048 * S, 3, roleProfile.smoothness),
        matGrip
    ));
    midChassis.position.set(0, L.camBaseY + L.basePlateH + L.midBodyH * 0.5 - 0.012 * S, 0);

    const topDeck = markNamedPart(makeMesh(
        'cam_top_deck',
        makeRoundedBox(L.camW + 0.014 * S, L.topDeckH, L.camD + 0.014 * S, 0.032 * S, 3, 2.55),
        matBody
    ));
    topDeck.position.set(0, L.camBaseY + L.camH - L.topDeckH * 0.5, 0);
    animGroup.add(basePlate, midChassis, topDeck);

    // Camera bottom rubber feet & 1/4"-20 tripod socket
    const footGeo = new THREE.CylinderGeometry(0.036 * S, 0.040 * S, 0.024 * S, 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cFoot = makeMesh(`cam_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkTrim);
            cFoot.position.set(sx * (L.camW * 0.36), L.camBaseY - 0.006 * S, sz * (L.camD * 0.32));
            animGroup.add(cFoot);
        }
    }
    footGeo.dispose();

    const tripodRing = makeMesh('cam_tripod_socket', new THREE.CylinderGeometry(0.052 * S, 0.052 * S, 0.012 * S, 16), matMetal);
    tripodRing.position.set(L.lensX, L.camBaseY - 0.002 * S, 0);
    animGroup.add(tripodRing);

    // ---- 3. Ergonomic Right-Hand Grip (-X side) & Shutter Assembly ----
    const gripX = -L.camW * 0.5 + 0.088 * S;
    const gripMain = markNamedPart(makeMesh(
        'cam_ergonomic_grip',
        makeRoundedBox(0.21 * S, L.camH * 0.88, 0.24 * S, 0.072 * S, 3, 2.5),
        matGrip
    ));
    gripMain.position.set(gripX, L.camCenterY - 0.018 * S, L.camD * 0.5 + 0.048 * S);

    const gripShoulder = makeMesh(
        'cam_grip_shoulder',
        makeRoundedBox(0.18 * S, 0.072 * S, 0.16 * S, 0.026 * S, 2, 2.4),
        matBody
    );
    gripShoulder.position.set(gripX + 0.004 * S, L.camBaseY + L.camH - 0.026 * S, L.camD * 0.5 + 0.032 * S);
    gripShoulder.rotation.x = 0.30;

    const frontDialGeo = makeLatheProfile([
        [0, -0.022 * S], [0.044 * S, -0.022 * S], [0.048 * S, -0.014 * S],
        [0.048 * S, 0.014 * S], [0.044 * S, 0.022 * S], [0, 0.022 * S]
    ], 20);
    const frontDial = makeMesh('cam_front_cmd_dial', frontDialGeo, matMetal);
    frontDial.position.set(gripX + 0.012 * S, L.camBaseY + L.camH - 0.092 * S, L.camD * 0.5 + 0.132 * S);
    frontDial.rotation.x = 0.25;

    const shutterCollar = makeMesh('cam_shutter_collar', new THREE.CylinderGeometry(L.rShutter * 1.38, L.rShutter * 1.48, 0.022 * S, 18), matAccent);
    shutterCollar.position.set(gripX + 0.004 * S, L.camBaseY + L.camH + 0.010 * S, L.camD * 0.5 + 0.036 * S);
    shutterCollar.rotation.x = 0.30;

    const shutterBtn = markNamedPart(makeMesh('cam_shutter_button', new THREE.CylinderGeometry(L.rShutter, L.rShutter * 1.05, 0.036 * S, 18), matMetal));
    shutterBtn.position.set(gripX + 0.004 * S, L.camBaseY + L.camH + 0.024 * S, L.camD * 0.5 + 0.042 * S);
    shutterBtn.rotation.x = 0.30;

    const recBtn = makeMesh('cam_rec_button', new THREE.CylinderGeometry(L.rButton * 0.92, L.rButton, 0.022 * S, 14), matAccent);
    recBtn.position.set(gripX + 0.095 * S, L.camBaseY + L.camH + 0.008 * S, 0.055 * S);

    const c1Btn = makeMesh('cam_custom_c1_button', new THREE.CylinderGeometry(L.rButton * 0.85, L.rButton * 0.92, 0.020 * S, 14), matDarkTrim);
    c1Btn.position.set(gripX + 0.095 * S, L.camBaseY + L.camH + 0.007 * S, -0.025 * S);

    animGroup.add(gripMain, gripShoulder, frontDial, shutterCollar, shutterBtn, recBtn, c1Btn);

    // ---- 4. EVF Prism Hump, Hot Shoe & Rear Eyecup ----
    const evfHousing = markNamedPart(makeMesh(
        'cam_evf_prism',
        makeRoundedBox(L.evfW, L.evfH, L.evfD, 0.038 * S, 3, 2.5, 0.84),
        matBody
    ));
    evfHousing.position.set(0, L.evfY, L.evfZ);
    animGroup.add(evfHousing);

    const hotShoeY = L.evfY + L.evfH * 0.5 + 0.006 * S;
    const hotShoeBase = markNamedPart(makeMesh(
        'cam_hot_shoe_base',
        makeRoundedBox(0.14 * S, 0.016 * S, 0.14 * S, 0.004 * S, 2, 2.4),
        matMetal
    ));
    hotShoeBase.position.set(0, hotShoeY, L.evfZ + 0.010 * S);
    animGroup.add(hotShoeBase);

    const railGeo = makeRoundedBox(0.022 * S, 0.020 * S, 0.13 * S, 0.004 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`cam_hot_shoe_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal);
        rail.position.set(sx * 0.058 * S, hotShoeY + 0.012 * S, L.evfZ + 0.010 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 8);
    for (let i = -1; i <= 1; i++) {
        const pin = makeMesh(`cam_hot_shoe_pin_${i + 2}`, pinGeo, matAccent);
        pin.position.set(i * 0.024 * S, hotShoeY + 0.008 * S, L.evfZ + 0.028 * S);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    const evfEyecup = markNamedPart(makeMesh(
        'cam_evf_eyecup',
        makeRecessedPanel(0.18 * S, 0.125 * S, 0.072 * S, 0.026 * S, 0.038 * S, 0.010 * S, { face: '-z' }),
        matGrip
    ));
    evfEyecup.position.set(0, L.evfY - 0.006 * S, L.evfZ - L.evfD * 0.5 - 0.012 * S);
    const evfGlass = makeMesh('cam_evf_glass', makeRoundedBox(0.11 * S, 0.068 * S, 0.014 * S, 0.005 * S, 2, 2.4), matGlass);
    evfGlass.position.set(0, L.evfY - 0.006 * S, L.evfZ - L.evfD * 0.5 - 0.016 * S);
    animGroup.add(evfEyecup, evfGlass);

    // ---- 5. Top Deck Dials, Top OLED & Strap Lugs ----
    const dialProfile = (r, h) => makeLatheProfile([
        [0, 0], [r * 0.94, 0], [r, h * 0.18], [r, h * 0.84], [r * 0.92, h], [0, h]
    ], 24);

    const modeDial = markNamedPart(makeMesh('cam_mode_dial', dialProfile(L.rModeDial, 0.056 * S), matDarkTrim));
    modeDial.position.set(L.camW * 0.28, L.camBaseY + L.camH - 0.008 * S, -0.010 * S);
    animGroup.add(modeDial);

    const matModeDialDecal = makeCanvasDecal('mat_cam_mode_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1B1F26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9AA6B4';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        const labels = ['M', 'S', 'A', 'P', 'C1', 'C2'];
        ctx2d.fillStyle = '#F0F4F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        labels.forEach((lbl, idx) => {
            const ang = (idx / labels.length) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.fillText(lbl, cx + Math.cos(ang) * w * 0.30, cy + Math.sin(ang) * h * 0.30, 56);
        });
        ctx2d.fillStyle = accentHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, { size: 256, clipCircle: true });
    mountSurfaceDecal('cam_mode_dial_face', modeDial, matModeDialDecal, [L.rModeDial * 1.68, L.rModeDial * 1.68], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const expDial = markNamedPart(makeMesh('cam_exp_dial', dialProfile(L.rExpDial, 0.048 * S), matMetal));
    expDial.position.set(-L.camW * 0.25, L.camBaseY + L.camH - 0.008 * S, -0.048 * S);
    animGroup.add(expDial);

    const matExpDialDecal = makeCanvasDecal('mat_cam_exp_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#20262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 5;
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * w * 0.32, cy + Math.sin(ang) * h * 0.32);
            ctx2d.lineTo(cx + Math.cos(ang) * w * 0.44, cy + Math.sin(ang) * h * 0.44);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('±3', cx, cy, 80);
    }, { size: 256, clipCircle: true });
    mountSurfaceDecal('cam_exp_dial_face', expDial, matExpDialDecal, [L.rExpDial * 1.64, L.rExpDial * 1.64], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const topOledBezel = markNamedPart(makeMesh(
        'cam_top_oled_bezel',
        makeRoundedBox(0.16 * S, 0.018 * S, 0.11 * S, 0.006 * S, 2, 2.4),
        matDarkTrim
    ));
    topOledBezel.position.set(-L.camW * 0.25, L.camBaseY + L.camH + 0.004 * S, 0.068 * S);
    animGroup.add(topOledBezel);

    const matTopOled = makeCanvasDecal('mat_cam_top_oled', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#080C12';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = hudHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.fillText('1/250', 18, 58, w - 36);
        ctx2d.fillStyle = '#E8F2FA';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('F1.4  RAW', 18, 118, w - 36);
    }, {
        width: 256, height: 160, transparent: false,
        dayEmissive: hudHex, dayEmissiveIntensity: 0.25,
        nightEmissive: hudHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('cam_top_oled_face', topOledBezel, matTopOled, [0.132 * S, 0.084 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const lugPostGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.044 * S, 10);
    const lugRingGeo = new THREE.TorusGeometry(0.032 * S, 0.006 * S, 8, 16);
    for (const sx of [-1, 1]) {
        const lugPost = makeMesh(`cam_strap_lug_${sx > 0 ? 'l' : 'r'}`, lugPostGeo, matMetal);
        lugPost.rotation.z = Math.PI * 0.5;
        lugPost.position.set(sx * (L.camW * 0.5 + 0.012 * S), L.camBaseY + L.camH - 0.075 * S, 0.010 * S);
        const lugRing = makeMesh(`cam_strap_ring_${sx > 0 ? 'l' : 'r'}`, lugRingGeo, matMetal);
        lugRing.rotation.y = Math.PI * 0.5;
        lugRing.position.set(sx * (L.camW * 0.5 + 0.036 * S), L.camBaseY + L.camH - 0.095 * S, 0.010 * S);
        animGroup.add(lugPost, lugRing);
    }
    lugPostGeo.dispose();
    lugRingGeo.dispose();

    // ---- 6. Front Face: Bayonet Mount, Brand Badge, AF LED & Lens / CMOS Sensor ----
    const mountFlangeGeo = makeLatheProfile([
        [0, 0], [L.rMount, 0], [L.rMount, 0.032 * S], [L.rMount * 0.94, 0.044 * S], [0, 0.044 * S]
    ], 32);
    const mountFlange = markNamedPart(makeMesh('cam_bayonet_mount', mountFlangeGeo, matMetal));
    mountFlange.rotation.x = Math.PI * 0.5;
    mountFlange.position.set(L.lensX, L.lensY, L.mountFrontZ - 0.010 * S);
    animGroup.add(mountFlange);

    const releaseBtn = makeMesh('cam_lens_release_btn', new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.024 * S, 14), matMetal);
    releaseBtn.rotation.x = Math.PI * 0.5;
    releaseBtn.position.set(L.lensX + L.rMount + 0.042 * S, L.lensY - 0.045 * S, L.mountFrontZ + 0.006 * S);

    const afLed = makeMesh('cam_af_assist_led', new THREE.SphereGeometry(0.016 * S, 10, 8), matAccent);
    afLed.position.set(-L.camW * 0.28, L.camBaseY + L.camH - 0.090 * S, L.mountFrontZ + 0.008 * S);
    animGroup.add(releaseBtn, afLed);

    const matBrandDecal = makeCanvasDecal('mat_cam_brand_badge', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = colorway === 'silver_heritage' ? '#1E242C' : '#EBF2F8';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('OP3D', 16, 68, w - 32);
        ctx2d.fillStyle = accentHex;
        ctx2d.fillRect(16, 84, 140, 10);
    }, { width: 256, height: 112 });
    mountSurfaceDecal('cam_brand_badge_face', topDeck, matBrandDecal, [0.16 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, offsetUV: [L.camW * 0.30, 0], parent: animGroup
    });

    if (L.hasLensAttached) {
        const lensRearCollar = markNamedPart(makeMesh(
            'cam_lens_rear_collar',
            makeLatheProfile([
                [0, 0], [L.rLensBarrel * 0.94, 0], [L.rLensBarrel, 0.02 * S],
                [L.rLensBarrel, 0.11 * S], [L.rLensBarrel * 0.96, 0.12 * S], [0, 0.12 * S]
            ], 32),
            matBody
        ));
        lensRearCollar.rotation.x = Math.PI * 0.5;
        lensRearCollar.position.set(L.lensX, L.lensY, L.mountFrontZ + 0.028 * S);

        const apertureRing = makeMesh(
            'cam_lens_aperture_ring',
            makeLatheProfile([
                [0, 0], [L.rLensBarrel * 1.02, 0], [L.rLensBarrel * 1.02, 0.056 * S], [0, 0.056 * S]
            ], 32),
            matMetal
        );
        apertureRing.rotation.x = Math.PI * 0.5;
        apertureRing.position.set(L.lensX, L.lensY, L.mountFrontZ + 0.132 * S);

        const lensAccentRing = makeMesh(
            'cam_lens_accent_ring',
            new THREE.TorusGeometry(L.rLensBarrel * 1.01, 0.007 * S, 8, 32),
            matAccent
        );
        lensAccentRing.position.set(L.lensX, L.lensY, L.mountFrontZ + 0.194 * S);

        const focusRing = markNamedPart(makeMesh(
            'cam_lens_focus_ring',
            makeLatheProfile([
                [0, 0], [L.rFocusRing * 0.96, 0], [L.rFocusRing, 0.015 * S],
                [L.rFocusRing, 0.145 * S], [L.rFocusRing * 0.96, 0.160 * S], [0, 0.160 * S]
            ], 32),
            matDarkTrim
        ));
        focusRing.rotation.x = Math.PI * 0.5;
        focusRing.position.set(L.lensX, L.lensY, L.mountFrontZ + 0.198 * S);

        const frontBarrel = markNamedPart(makeMesh(
            'cam_lens_front_barrel',
            makeLatheProfile([
                [0, 0], [L.rLensBarrel * 0.98, 0], [L.rLensBarrel * 0.98, 0.072 * S],
                [L.rLensBarrel * 0.86, 0.088 * S], [L.rLensBarrel * 0.78, 0.068 * S],
                [L.rLensBarrel * 0.72, 0.028 * S], [0, 0.028 * S]
            ], 32),
            matBody
        ));
        frontBarrel.rotation.x = Math.PI * 0.5;
        frontBarrel.position.set(L.lensX, L.lensY, L.mountFrontZ + 0.348 * S);

        const opticalCoreDisc = makeMesh(
            'cam_lens_optical_disc',
            new THREE.CylinderGeometry(L.rLensBarrel * 0.68, L.rLensBarrel * 0.68, 0.016 * S, 24),
            matSensor
        );
        opticalCoreDisc.rotation.x = Math.PI * 0.5;
        opticalCoreDisc.position.set(L.lensX, L.lensY, L.mountFrontZ + 0.376 * S);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.lensX, L.lensY, L.mountFrontZ + 0.390 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const irisRing = makeMesh('cam_lens_iris_ring', new THREE.TorusGeometry(L.rLensBarrel * 0.52, 0.008 * S, 8, 24), matMetal);
        corePivot.add(irisRing);

        const frontGlass = markNamedPart(makeMesh(
            'cam_lens_front_glass',
            makeLatheProfile([
                [0, 0.036 * S], [L.rLensBarrel * 0.38, 0.030 * S],
                [L.rLensBarrel * 0.64, 0.014 * S], [L.rLensBarrel * 0.74, 0], [0, 0]
            ], 28),
            matGlass,
            false
        ));
        frontGlass.rotation.x = Math.PI * 0.5;
        frontGlass.position.set(L.lensX, L.lensY, L.mountFrontZ + 0.394 * S);

        animGroup.add(lensRearCollar, apertureRing, lensAccentRing, focusRing, frontBarrel, opticalCoreDisc, frontGlass);
    } else {
        const sensorThroat = markNamedPart(makeMesh(
            'cam_sensor_throat',
            makeRecessedPanel(L.rMount * 1.44, L.rMount * 1.44, 0.048 * S, 0.028 * S, 0.032 * S, 0.008 * S, { face: '+z' }),
            matDarkTrim
        ));
        sensorThroat.position.set(L.lensX, L.lensY, L.mountFrontZ + 0.014 * S);

        const sensorFrame = makeMesh(
            'cam_cmos_frame',
            makeRoundedBox(0.21 * S, 0.145 * S, 0.018 * S, 0.008 * S, 2, 2.4),
            matMetal
        );
        sensorFrame.position.set(L.lensX, L.lensY, L.mountFrontZ + 0.014 * S);

        const cmosSensor = markNamedPart(makeMesh(
            'cam_cmos_sensor',
            makeRoundedBox(0.18 * S, 0.12 * S, 0.012 * S, 0.004 * S, 2, 2.4),
            matSensor
        ));
        cmosSensor.position.set(L.lensX, L.lensY, L.mountFrontZ + 0.022 * S);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.lensX, L.lensY, L.mountFrontZ + 0.030 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        corePivot.add(makeMesh('cam_sensor_glint_ring', new THREE.TorusGeometry(0.056 * S, 0.005 * S, 8, 24), matAccent, false));

        const cPinGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.014 * S, 8);
        for (let i = -2; i <= 2; i++) {
            const ang = (i * 0.22);
            const cPin = makeMesh(`cam_mount_pin_${i + 3}`, cPinGeo, matAccent);
            cPin.rotation.x = Math.PI * 0.5;
            cPin.position.set(L.lensX + Math.sin(ang) * L.rMount * 0.78, L.lensY + Math.cos(ang) * L.rMount * 0.78, L.mountFrontZ + 0.034 * S);
            animGroup.add(cPin);
        }
        cPinGeo.dispose();

        animGroup.add(sensorThroat, sensorFrame, cmosSensor);
    }

    // ---- 7. Rear Face (-Z): Articulating Live-View LCD, Thumb Rest & Control Cluster ----
    const lcdW = L.camW * 0.54;
    const lcdH = L.camH * 0.64;
    const rearLcdHousing = markNamedPart(makeMesh(
        'cam_rear_lcd_housing',
        makeRecessedPanel(lcdW, lcdH, 0.044 * S, 0.024 * S, 0.014 * S, 0.008 * S, { face: '-z' }),
        matDarkTrim
    ));
    rearLcdHousing.position.set(L.camW * 0.14, L.camCenterY - 0.032 * S, -L.camD * 0.5 - 0.006 * S);
    animGroup.add(rearLcdHousing);

    const matRearLcd = makeCanvasDecal('mat_cam_rear_lcd', (ctx2d, w, h) => {
        const grad = ctx2d.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, '#102032');
        grad.addColorStop(1, '#09111A');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx2d.lineWidth = 2;
        for (const f of [0.333, 0.666]) {
            ctx2d.beginPath(); ctx2d.moveTo(w * f, 0); ctx2d.lineTo(w * f, h); ctx2d.stroke();
            ctx2d.beginPath(); ctx2d.moveTo(0, h * f); ctx2d.lineTo(w, h * f); ctx2d.stroke();
        }
        ctx2d.strokeStyle = hudHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w * 0.42, h * 0.36, w * 0.16, h * 0.24);
        ctx2d.fillStyle = 'rgba(0,0,0,0.65)';
        ctx2d.fillRect(0, h - 54, w, 54);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('1/250   F1.4   ISO 400   RAW', 24, h - 18, w - 48);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(w - 72, 18, 48, 22);
    }, {
        width: 512, height: 340, transparent: false,
        dayEmissive: hudHex, dayEmissiveIntensity: 0.28,
        nightEmissive: hudHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('cam_rear_lcd_screen', rearLcdHousing, matRearLcd, [lcdW * 0.86, lcdH * 0.84], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearColX = -L.camW * 0.32;
    const thumbRest = makeMesh(
        'cam_rear_thumb_rest',
        makeRoundedBox(0.15 * S, 0.072 * S, 0.056 * S, 0.022 * S, 2, 2.4),
        matGrip
    );
    thumbRest.position.set(rearColX - 0.04 * S, L.camBaseY + L.camH - 0.095 * S, -L.camD * 0.5 - 0.016 * S);

    const rearWheel = markNamedPart(makeMesh('cam_rear_control_wheel', dialProfile(L.rRearWheel, 0.024 * S), matMetal));
    rearWheel.rotation.x = -Math.PI * 0.5;
    rearWheel.position.set(rearColX, L.camCenterY - 0.085 * S, -L.camD * 0.5 + 0.002 * S);

    const rearBtnGeo = new THREE.CylinderGeometry(L.rButton, L.rButton * 1.06, 0.022 * S, 12);
    const rearBtns = [
        ['af_on', rearColX + 0.045 * S, L.camCenterY + 0.13 * S],
        ['menu', rearColX + 0.065 * S, L.camCenterY + 0.04 * S],
        ['play', rearColX - 0.045 * S, L.camCenterY + 0.04 * S],
        ['disp', rearColX - 0.055 * S, L.camCenterY - 0.19 * S]
    ];
    for (const [tag, bx, by] of rearBtns) {
        const rBtn = makeMesh(`cam_rear_btn_${tag}`, rearBtnGeo, matDarkTrim);
        rBtn.rotation.x = -Math.PI * 0.5;
        rBtn.position.set(bx, by, -L.camD * 0.5 - 0.004 * S);
        animGroup.add(rBtn);
    }
    rearBtnGeo.dispose();
    animGroup.add(thumbRest, rearWheel);

    // ---- 8. Side I/O Port Door (+X) & SD Card Slot (-X) ----
    const ioPortDoor = markNamedPart(makeMesh(
        'cam_side_io_door',
        makeRecessedPanel(0.036 * S, L.camH * 0.52, L.camD * 0.56, 0.016 * S, 0.012 * S, 0.006 * S, { face: '+x' }),
        matDarkTrim
    ));
    ioPortDoor.position.set(L.camW * 0.5 + 0.004 * S, L.camCenterY - 0.025 * S, 0);

    const sdCardDoor = makeMesh(
        'cam_sd_card_door',
        makeRoundedBox(0.024 * S, L.camH * 0.46, L.camD * 0.48, 0.008 * S, 2, 2.4),
        matDarkTrim
    );
    sdCardDoor.position.set(-L.camW * 0.5 - 0.004 * S, L.camCenterY - 0.025 * S, -0.02 * S);
    animGroup.add(ioPortDoor, sdCardDoor);

    // ---- 9. Standard Sockets, Colliders & Finalize ----
    addSocket('label_anchor', animGroup, [0, L.evfY + L.evfH * 0.5 + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_camera_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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