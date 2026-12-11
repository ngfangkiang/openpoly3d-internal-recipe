// Asset: pro_studio_tablet | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial showcase digital tablet on an articulated anodized plinth with magnetic stylus dock & folio keyboard deck.

export const meta = {
    id: 'pro_studio_tablet',
    name: 'Pro Studio Tablet Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'touch_display'],
    sceneTags: ['tablet', 'electronics', 'ecommerce', 'product', 'stylus', 'keyboard', 'showcase', 'saas'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'space_silver', options: ['space_silver', 'midnight_graphite', 'champagne_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        aspectRatio: { type: 'number', group: 'proportion', default: 1.38, min: 1.22, max: 1.56, step: 0.06 },
        hasStylusDock: { type: 'boolean', group: 'structure', default: true },
        hasKeyboardDeck: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Space Silver Studio', values: { colorway: 'space_silver', accentColor: '', aspectRatio: 1.38, hasStylusDock: true, hasKeyboardDeck: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Slate Mini', values: { colorway: 'midnight_graphite', accentColor: '', aspectRatio: 1.22, hasStylusDock: false, hasKeyboardDeck: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Champagne Pro', values: { colorway: 'champagne_gold', accentColor: '', aspectRatio: 1.56, hasStylusDock: true, hasKeyboardDeck: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Creator Mode', values: { colorway: 'midnight_graphite', accentColor: '#00E5FF', aspectRatio: 1.38, hasStylusDock: true, hasKeyboardDeck: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gold Folio Desk', values: { colorway: 'champagne_gold', accentColor: '#FF9E2C', aspectRatio: 1.28, hasStylusDock: false, hasKeyboardDeck: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pro_wireless_headphones', 'studio_smart_speaker', 'minimal_smartwatch_stand', 'ergonomic_creator_mouse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['space_silver', 'midnight_graphite', 'champagne_gold'], 'space_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const aspectRatio = clamp(options.aspectRatio, 1.22, 1.56, 1.38);
    const hasStylusDock = options.hasStylusDock !== undefined ? Boolean(options.hasStylusDock) : true;
    const hasKeyboardDeck = options.hasKeyboardDeck !== undefined ? Boolean(options.hasKeyboardDeck) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, aspectRatio, hasStylusDock, hasKeyboardDeck, nightMode, scale: S });

    const PALETTES = {
        space_silver: { body: '#C8D1DC', trim: '#8E99A8', plinth: '#232832', bezel: '#141820', kbd: '#343B48', stylus: '#EEF2F7', glow: '#00E5FF' },
        midnight_graphite: { body: '#3C434F', trim: '#292F38', plinth: '#1B1F27', bezel: '#0E1117', kbd: '#232833', stylus: '#4E5766', glow: '#58A6FF' },
        champagne_gold: { body: '#D8C29D', trim: '#B3976B', plinth: '#2A2520', bezel: '#181512', kbd: '#3D352E', stylus: '#F5ECDC', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.space_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const tabHVal = 0.64 * S;
    const tabWVal = tabHVal * aspectRatio;
    const plinthHVal = 0.135 * S;
    const hingeYVal = plinthHVal + 0.44 * S;
    const hingeZVal = -0.11 * S;

    const L = strictLayout({
        S,
        plinthW: Math.max(0.86 * S, tabWVal * 0.96),
        plinthH: plinthHVal,
        plinthD: 0.62 * S,
        tabW: tabWVal,
        tabH: tabHVal,
        tabD: 0.056 * S,
        screenW: tabWVal * 0.86,
        screenH: tabHVal * 0.83,
        hingeY: hingeYVal,
        hingeZ: hingeZVal,
        tabOffsetY: 0.08 * S,
        tabOffsetZ: 0.085 * S,
        kbdW: Math.min(0.68 * S, tabWVal * 0.78),
        kbdD: 0.24 * S,
        kbdH: 0.032 * S,
        rBarrel: 0.036 * S,
        rStylus: 0.017 * S,
        rLensMain: 0.028 * S,
        rLensWide: 0.024 * S,
        rGem: 0.038 * S
    });

    const matBody = makeMat('mat_tablet_body', 'metal_hardware', {
        color: pal.body, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.25
    });
    const matTrim = makeMat('mat_tablet_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
    });
    const matPlinth = makeMat('mat_tablet_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matBezel = makeMat('mat_tablet_bezel', 'primary_surface', {
        color: pal.bezel, roughness: 0.16, metalness: 0.10, hdrClearcoat: 0.80
    });
    const matKbd = makeMat('mat_tablet_kbd', 'cloth_accent', {
        color: pal.kbd, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matStylus = makeMat('mat_tablet_stylus', 'primary_surface', {
        color: pal.stylus, roughness: 0.38, metalness: 0.08, hdrClearcoat: 0.45
    });
    const matGlass = makeMat('mat_tablet_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.20, side: THREE.FrontSide, depthWrite: false
    });
    const matLensGlass = makeMat('mat_tablet_lens_glass', 'glass_clear', {
        color: '#1C2E45', roughness: 0.08, metalness: 0.38, hdrMetalness: 0.65
    });
    const matGlow = makeMat('mat_tablet_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_tablet_screen_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D131F';
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.fillStyle = '#161F30';
        ctx2d.fillRect(0, 0, w, 34);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 15px sans-serif';
        ctx2d.fillText('STUDIO OS 4.0', 18, 22, 160);
        ctx2d.fillText('100%  5G', w - 92, 22, 80);

        ctx2d.fillStyle = '#131B2A';
        ctx2d.fillRect(14, 46, 76, h - 60);
        for (let i = 0; i < 5; i++) {
            ctx2d.fillStyle = i === 1 ? glowHex : '#2A364D';
            ctx2d.fillRect(28, 62 + i * 54, 48, 36);
        }

        const vpX = 104;
        const vpY = 46;
        const vpW = w - 230;
        const vpH = h - 134;
        ctx2d.fillStyle = '#111927';
        ctx2d.fillRect(vpX, vpY, vpW, vpH);
        ctx2d.strokeStyle = '#25334A';
        ctx2d.lineWidth = 2;
        for (let gx = vpX + 28; gx < vpX + vpW; gx += 34) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, vpY); ctx2d.lineTo(gx, vpY + vpH); ctx2d.stroke();
        }
        for (let gy = vpY + 28; gy < vpY + vpH; gy += 34) {
            ctx2d.beginPath(); ctx2d.moveTo(vpX, gy); ctx2d.lineTo(vpX + vpW, gy); ctx2d.stroke();
        }

        const cx = vpX + vpW * 0.5;
        const cy = vpY + vpH * 0.5;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 56, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(cx - 38, cy - 38, 76, 76);

        const insX = w - 114;
        ctx2d.fillStyle = '#131B2A';
        ctx2d.fillRect(insX, 46, 100, h - 60);
        ctx2d.fillStyle = '#9FB0C8';
        ctx2d.font = 'bold 12px sans-serif';
        ctx2d.fillText('LAYERS', insX + 12, 68, 78);
        const barColors = [glowHex, '#3FB950', '#FF9E2C', '#A371F7'];
        for (let b = 0; b < 4; b++) {
            ctx2d.fillStyle = '#1F2A3E';
            ctx2d.fillRect(insX + 10, 82 + b * 48, 80, 34);
            ctx2d.fillStyle = barColors[b];
            ctx2d.fillRect(insX + 16, 98 + b * 48, 56 - b * 8, 8);
        }

        ctx2d.fillStyle = '#141D2E';
        ctx2d.fillRect(104, h - 76, vpW, 62);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(118, h - 56, vpW * 0.62, 12);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(118, h - 34, vpW * 0.38, 12);
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.14, metalness: 0.06,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    const matPlaque = makeCanvasDecal('mat_tablet_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('PRO STUDIO TAB', 34, 68, w - 68);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('OLED 120HZ  |  M-SERIES', 34, 114, w - 68);
    }, {
        width: 512, height: 144, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.space_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tablet_body) matByName.mat_tablet_body.color.set(p.body);
        if (matByName.mat_tablet_trim) matByName.mat_tablet_trim.color.set(p.trim);
        if (matByName.mat_tablet_plinth) matByName.mat_tablet_plinth.color.set(p.plinth);
        if (matByName.mat_tablet_bezel) matByName.mat_tablet_bezel.color.set(p.bezel);
        if (matByName.mat_tablet_kbd) matByName.mat_tablet_kbd.color.set(p.kbd);
        if (matByName.mat_tablet_stylus) matByName.mat_tablet_stylus.color.set(p.stylus);
        if (matByName.mat_tablet_glow) {
            matByName.mat_tablet_glow.color.set(g);
            setDayEmissive(matByName.mat_tablet_glow, g, 0.35);
            setNightEmissive(matByName.mat_tablet_glow, g, 1.45);
        }
        if (matByName.mat_tablet_plaque_decal) {
            setDayEmissive(matByName.mat_tablet_plaque_decal, g, 0.25);
            setNightEmissive(matByName.mat_tablet_plaque_decal, g, 1.15);
        }
    });

    // 1. Studio Display Plinth + Machined Feet + Front Spec Plaque
    const plinth = markNamedPart(makeMesh(
        'showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5 + 0.020 * S, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            foot.position.set(sx * (L.plinthW * 0.40), 0.016 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.095 * S, 0.038 * S, 0.010 * S, 2, 2.6),
        matBody
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.072 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Cantilever Stand Column & Hinge Assembly
    const plinthTopY = L.plinthH + 0.020 * S;
    const standBaseZ = -L.plinthD * 0.28;
    const standCollar = makeMesh(
        'stand_collar_bot',
        makeRoundedBox(0.24 * S, 0.040 * S, 0.18 * S, 0.014 * S, 2, roleProfile.smoothness),
        matTrim
    );
    standCollar.position.set(0, plinthTopY + 0.012 * S, standBaseZ);
    animGroup.add(standCollar);

    const standArm = markNamedPart(makeStrutBetween(
        'stand_cantilever_arm',
        [0, plinthTopY + 0.010 * S, standBaseZ],
        [0, L.hingeY, L.hingeZ],
        [0.048 * S, 0.036 * S],
        matBody,
        { embedA: 0.025 * S, embedB: 0.020 * S, radialSeg: 12, parent: animGroup }
    ));

    const hingeBarrelGeo = makeLatheProfile([
        [0, -0.14 * S],
        [L.rBarrel, -0.132 * S],
        [L.rBarrel, 0.132 * S],
        [0, 0.14 * S]
    ], 16);
    hingeBarrelGeo.rotateZ(-Math.PI * 0.5);
    const hingeBarrel = markNamedPart(makeMesh('stand_hinge_barrel', hingeBarrelGeo, matTrim));
    hingeBarrel.position.set(0, L.hingeY, L.hingeZ);
    animGroup.add(hingeBarrel);

    const capGeo = new THREE.CylinderGeometry(L.rBarrel * 0.72, L.rBarrel * 0.72, 0.014 * S, 12);
    capGeo.rotateZ(-Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`stand_hinge_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBody);
        cap.position.set(sx * 0.142 * S, L.hingeY, L.hingeZ);
        animGroup.add(cap);
    }
    capGeo.dispose();

    // 3. Articulated Tablet Pivot -> Zeroed Rest Pose with Tilted Offset Group
    const tabletPivot = markNamedPart(mountPivotAtLocal('tablet_tilt_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'display_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-24, 18] }
    }));
    const tabletOffset = makeOffsetGroup(tabletPivot, 'tablet_tilt_offset', { rot: [-0.20, 0, 0], pos: [0, 0, 0] });

    const vesaPuck = makeMesh(
        'stand_vesa_puck',
        makeRoundedBox(0.22 * S, 0.18 * S, 0.068 * S, 0.018 * S, 2, 2.5),
        matTrim
    );
    vesaPuck.position.set(0, L.tabOffsetY * 0.45, L.tabOffsetZ - L.tabD * 0.5 - 0.022 * S);
    tabletOffset.add(vesaPuck);

    const tabCenterY = L.tabOffsetY;
    const tabCenterZ = L.tabOffsetZ;

    // Primary Unibody Frame
    const tabletBody = markNamedPart(makeMesh(
        'tablet_unibody',
        makeRoundedBox(L.tabW, L.tabH, L.tabD, 0.044 * S, 3, 2.6),
        matBody
    ));
    tabletBody.position.set(0, tabCenterY, tabCenterZ);
    tabletOffset.add(tabletBody);

    // Front Recessed Bezel + Screen Plate + Full-Bleed UI Decal + Optical Glass
    const bezelDepth = 0.022 * S;
    const screenRecess = markNamedPart(makeMesh(
        'tablet_screen_recess',
        makeRecessedPanel(L.tabW * 0.93, L.tabH * 0.91, bezelDepth, 0.024 * S, 0.012 * S, 0.005 * S),
        matBezel
    ));
    screenRecess.position.set(0, tabCenterY, tabCenterZ + L.tabD * 0.5 - bezelDepth * 0.35);
    tabletOffset.add(screenRecess);

    const screenPlate = makeMesh(
        'tablet_screen_plate',
        makeRoundedBox(L.screenW + 0.012 * S, L.screenH + 0.012 * S, 0.010 * S, 0.004 * S, 2, 2.4),
        matBezel
    );
    screenPlate.position.set(0, tabCenterY, tabCenterZ + L.tabD * 0.5 + 0.003 * S);
    tabletOffset.add(screenPlate);

    mountSurfaceDecal('tablet_screen_ui', screenPlate, matScreen, [L.screenW, L.screenH], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: tabletOffset
    });

    const frontGlass = makeMesh(
        'tablet_front_glass',
        makeRoundedBox(L.screenW + 0.016 * S, L.screenH + 0.016 * S, 0.004 * S, 0.002 * S, 2, 2.4),
        matGlass,
        false
    );
    frontGlass.position.set(0, tabCenterY, tabCenterZ + L.tabD * 0.5 + 0.015 * S);
    tabletOffset.add(frontGlass);

    // Front Camera Pill & Lens Dot
    const camPill = makeMesh(
        'tablet_front_cam_pill',
        makeRoundedBox(0.068 * S, 0.016 * S, 0.010 * S, 0.006 * S, 2, 2.4),
        matPlinth
    );
    camPill.position.set(0, tabCenterY + L.tabH * 0.445, tabCenterZ + L.tabD * 0.5 + 0.009 * S);
    const frontLens = makeMesh('tablet_front_lens', new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 10), matLensGlass);
    frontLens.rotation.x = Math.PI * 0.5;
    frontLens.position.set(0, tabCenterY + L.tabH * 0.445, tabCenterZ + L.tabD * 0.5 + 0.012 * S);
    tabletOffset.add(camPill, frontLens);

    // Side Hardware Buttons, USB-C Port & Quad Speaker Grilles
    const btnPower = makeMesh(
        'tablet_btn_power',
        makeRoundedBox(0.056 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.4),
        matTrim
    );
    btnPower.position.set(L.tabW * 0.36, tabCenterY + L.tabH * 0.5 + 0.003 * S, tabCenterZ);
    tabletOffset.add(btnPower);

    const volGeo = makeRoundedBox(0.014 * S, 0.052 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    for (const [idx, dy] of [0.28, 0.17].entries()) {
        const volBtn = makeMesh(`tablet_btn_vol_${idx === 0 ? 'up' : 'dn'}`, volGeo, matTrim);
        volBtn.position.set(L.tabW * 0.5 + 0.003 * S, tabCenterY + L.tabH * dy, tabCenterZ);
        tabletOffset.add(volBtn);
    }
    volGeo.dispose();

    const usbcPort = makeMesh(
        'tablet_usbc_port',
        makeRoundedBox(0.064 * S, 0.014 * S, 0.022 * S, 0.005 * S, 2, 2.4),
        matPlinth
    );
    usbcPort.position.set(0, tabCenterY - L.tabH * 0.5 - 0.001 * S, tabCenterZ);
    tabletOffset.add(usbcPort);

    const spkGeo = makeRoundedBox(0.012 * S, 0.072 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const spk = makeMesh(`tablet_speaker_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, spkGeo, matPlinth);
            spk.position.set(sx * (L.tabW * 0.5 + 0.001 * S), tabCenterY + sy * (L.tabH * 0.34), tabCenterZ);
            tabletOffset.add(spk);
        }
    }
    spkGeo.dispose();

    // Rear Camera Island, Dual Optical Lenses, LiDAR, Flash, Emblem & Smart Connector
    const rearZ = tabCenterZ - L.tabD * 0.5;
    const camX = L.tabW * 0.34;
    const camY = tabCenterY + L.tabH * 0.31;
    const camIsland = markNamedPart(makeMesh(
        'tablet_cam_island',
        makeRoundedBox(0.145 * S, 0.145 * S, 0.024 * S, 0.026 * S, 3, 2.6),
        matTrim
    ));
    camIsland.position.set(camX, camY, rearZ - 0.006 * S);
    tabletOffset.add(camIsland);

    const lensOffsets = [
        { name: 'main', dx: -0.028 * S, dy: 0.028 * S, rad: L.rLensMain },
        { name: 'wide', dx: -0.028 * S, dy: -0.028 * S, rad: L.rLensWide }
    ];
    for (const ln of lensOffsets) {
        const ringGeo = new THREE.CylinderGeometry(ln.rad, ln.rad * 1.06, 0.018 * S, 16);
        ringGeo.rotateX(Math.PI * 0.5);
        const ring = makeMesh(`tablet_cam_ring_${ln.name}`, ringGeo, matBody);
        ring.position.set(camX + ln.dx, camY + ln.dy, rearZ - 0.018 * S);

        const glassGeo = new THREE.CylinderGeometry(ln.rad * 0.72, ln.rad * 0.72, 0.010 * S, 14);
        glassGeo.rotateX(Math.PI * 0.5);
        const glassLens = makeMesh(`tablet_cam_glass_${ln.name}`, glassGeo, matLensGlass);
        glassLens.position.set(camX + ln.dx, camY + ln.dy, rearZ - 0.024 * S);
        tabletOffset.add(ring, glassLens);
    }

    const lidarGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.010 * S, 12);
    lidarGeo.rotateX(Math.PI * 0.5);
    const lidar = makeMesh('tablet_cam_lidar', lidarGeo, matBezel);
    lidar.position.set(camX + 0.032 * S, camY - 0.024 * S, rearZ - 0.017 * S);

    const flashGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.010 * S, 12);
    flashGeo.rotateX(Math.PI * 0.5);
    const flash = makeMesh('tablet_cam_flash', flashGeo, matStylus);
    flash.position.set(camX + 0.032 * S, camY + 0.026 * S, rearZ - 0.017 * S);
    tabletOffset.add(lidar, flash);

    const rearEmblemGeo = new THREE.CylinderGeometry(0.048 * S, 0.052 * S, 0.008 * S, 18);
    rearEmblemGeo.rotateX(Math.PI * 0.5);
    const rearEmblem = makeMesh('tablet_rear_emblem', rearEmblemGeo, matTrim);
    rearEmblem.position.set(0, tabCenterY + L.tabH * 0.22, rearZ - 0.002 * S);
    tabletOffset.add(rearEmblem);

    const pogoGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 8);
    pogoGeo.rotateX(Math.PI * 0.5);
    for (const [idx, px] of [-0.032 * S, 0, 0.032 * S].entries()) {
        const pogo = makeMesh(`tablet_pogo_pin_${idx + 1}`, pogoGeo, matTrim);
        pogo.position.set(px, tabCenterY - L.tabH * 0.36, rearZ - 0.002 * S);
        tabletOffset.add(pogo);
    }
    pogoGeo.dispose();

    // 4. Optional Magnetic Stylus & Charging Dock (Structure Knob 1)
    if (hasStylusDock) {
        const stylusGroup = makeGroup('stylus_dock_assembly');
        const stylusY = tabCenterY + L.tabH * 0.5 + L.rStylus + 0.006 * S;

        const magPad = makeMesh(
            'stylus_mag_pad',
            makeRoundedBox(0.24 * S, 0.012 * S, 0.026 * S, 0.004 * S, 2, 2.4),
            matPlinth
        );
        magPad.position.set(-0.04 * S, tabCenterY + L.tabH * 0.5 + 0.002 * S, tabCenterZ);

        const stylusLen = Math.min(0.46 * S, L.tabW * 0.58);
        const halfSty = stylusLen * 0.5;
        const styGeo = makeLatheProfile([
            [0, -halfSty],
            [L.rStylus * 0.92, -halfSty + 0.014 * S],
            [L.rStylus, -halfSty + 0.032 * S],
            [L.rStylus, halfSty - 0.068 * S],
            [L.rStylus * 0.42, halfSty - 0.020 * S],
            [0, halfSty]
        ], 14);
        styGeo.rotateZ(-Math.PI * 0.5);
        const stylusBarrel = markNamedPart(makeMesh('stylus_barrel', styGeo, matStylus));
        stylusBarrel.position.set(-0.04 * S, stylusY, tabCenterZ);

        const styCollarGeo = new THREE.CylinderGeometry(L.rStylus * 1.08, L.rStylus * 1.08, 0.024 * S, 14);
        styCollarGeo.rotateZ(-Math.PI * 0.5);
        const styCollar = makeMesh('stylus_collar', styCollarGeo, matTrim);
        styCollar.position.set(-0.04 * S + halfSty - 0.088 * S, stylusY, tabCenterZ);

        const styNibGeo = new THREE.ConeGeometry(L.rStylus * 0.44, 0.028 * S, 12);
        styNibGeo.rotateZ(-Math.PI * 0.5);
        const styNib = makeMesh('stylus_nib', styNibGeo, matPlinth);
        styNib.position.set(-0.04 * S + halfSty + 0.004 * S, stylusY, tabCenterZ);

        const styLed = makeMesh(
            'stylus_charge_led',
            makeRoundedBox(0.032 * S, 0.008 * S, 0.010 * S, 0.003 * S, 2, 2.4),
            matGlow,
            false
        );
        styLed.position.set(-0.04 * S - halfSty * 0.55, stylusY + L.rStylus * 0.85, tabCenterZ + L.rStylus * 0.45);

        stylusGroup.add(magPad, stylusBarrel, styCollar, styNib, styLed);
        tabletOffset.add(stylusGroup);
    }

    // 5. Optional Cantilevered Folio Keyboard Deck (Structure Knob 2)
    if (hasKeyboardDeck) {
        const kbdGroup = makeGroup('folio_keyboard_assembly');
        const kbdZ = L.plinthD * 0.14;
        const kbdY = plinthTopY + L.kbdH * 0.5 - 0.006 * S;
        kbdGroup.position.set(0, kbdY, kbdZ);
        kbdGroup.rotation.x = 0.07;

        const kbdDeck = markNamedPart(makeMesh(
            'kbd_chassis',
            makeRoundedBox(L.kbdW, L.kbdH, L.kbdD, 0.012 * S, 2, 2.5),
            matBody
        ));
        const kbdWell = makeMesh(
            'kbd_keywell',
            makeRecessedPanel(L.kbdW * 0.90, 0.016 * S, L.kbdD * 0.56, 0.014 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' }),
            matKbd
        );
        kbdWell.position.set(0, L.kbdH * 0.5 - 0.004 * S, -L.kbdD * 0.16);
        kbdGroup.add(kbdDeck, kbdWell);

        const rowW = L.kbdW * 0.82;
        const rowGeo = makeRoundedBox(rowW, 0.010 * S, 0.022 * S, 0.003 * S, 2, 2.4);
        for (let r = 0; r < 3; r++) {
            const keyRow = makeMesh(`kbd_key_row_${r + 1}`, rowGeo, matBezel);
            keyRow.position.set(0, L.kbdH * 0.5 + 0.002 * S, -L.kbdD * 0.34 + r * 0.032 * S);
            kbdGroup.add(keyRow);
        }
        rowGeo.dispose();

        const spacebar = makeMesh(
            'kbd_spacebar',
            makeRoundedBox(rowW * 0.44, 0.010 * S, 0.022 * S, 0.003 * S, 2, 2.4),
            matBezel
        );
        spacebar.position.set(0, L.kbdH * 0.5 + 0.002 * S, -L.kbdD * 0.34 + 3 * 0.032 * S);

        const trackpad = makeMesh(
            'kbd_trackpad',
            makeRoundedBox(L.kbdW * 0.34, 0.008 * S, L.kbdD * 0.28, 0.004 * S, 2, 2.4),
            matBezel
        );
        trackpad.position.set(0, L.kbdH * 0.5 + 0.001 * S, L.kbdD * 0.28);

        kbdGroup.add(spacebar, trackpad);
        animGroup.add(kbdGroup);
    }

    // 6. Corner Holographic Status Emitter & Spinning Energy Core
    const emitterX = -L.plinthW * 0.37;
    const emitterZ = -L.plinthD * 0.28;
    const emitterBase = makeMesh(
        'holo_emitter_base',
        makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness),
        matTrim
    );
    emitterBase.position.set(emitterX, plinthTopY + 0.008 * S, emitterZ);
    animGroup.add(emitterBase);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [emitterX, plinthTopY + 0.095 * S, emitterZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh(
        'holo_status_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0))),
        matGlow,
        false
    );
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    // 7. Standard Showcase Socket & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.hingeY + L.tabH * 0.58 + 0.14 * S, L.hingeZ + L.tabOffsetZ], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(plinth, { name: 'col_tablet_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(tabletBody, { name: 'col_tablet_screen', type: 'box', parentNode: tabletOffset, layer: 'prop' });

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