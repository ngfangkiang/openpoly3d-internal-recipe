// Asset: insulated_water_bottle | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Insulated stainless-steel sport water bottle with silicone boot, grip sleeve, rear level gauge, hinged flip-top lid, carry loop & studio plinth.

export const meta = {
    id: 'insulated_water_bottle',
    name: 'Insulated Sport Water Bottle',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product', 'hinge_lid'],
    sceneTags: ['ecommerce', 'product', 'bottle', 'hydration', 'sport', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_cobalt', options: ['alpine_cobalt', 'glacier_white', 'ember_coral', 'sage_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bottleHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasCarryLoop: { type: 'boolean', group: 'structure', default: true },
        hasDisplayPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Alpine Cobalt Hero', values: { colorway: 'alpine_cobalt', accentColor: '', bottleHeight: 1.0, hasCarryLoop: true, hasDisplayPlinth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Travel Flask', values: { colorway: 'glacier_white', accentColor: '', bottleHeight: 0.85, hasCarryLoop: false, hasDisplayPlinth: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Expedition 1L Edition', values: { colorway: 'sage_titanium', accentColor: '', bottleHeight: 1.18, hasCarryLoop: true, hasDisplayPlinth: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Smart Hydration Glow', values: { colorway: 'alpine_cobalt', accentColor: '#00E5FF', bottleHeight: 1.05, hasCarryLoop: true, hasDisplayPlinth: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Trail Loop', values: { colorway: 'ember_coral', accentColor: '#FF9E2C', bottleHeight: 0.95, hasCarryLoop: true, hasDisplayPlinth: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['insulated_travel_mug', 'smart_hydration_dock', 'sport_gym_duffel', 'wireless_sport_earbuds'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_cobalt', 'glacier_white', 'ember_coral', 'sage_titanium'], 'alpine_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bottleHeight = clamp(options.bottleHeight, 0.85, 1.18, 1.0);
    const hasCarryLoop = options.hasCarryLoop !== undefined ? Boolean(options.hasCarryLoop) : true;
    const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, bottleHeight, hasCarryLoop, hasDisplayPlinth, nightMode, scale: S });

    const PALETTES = {
        alpine_cobalt: { body: '#2F6FD6', rubber: '#222831', lid: '#2C3440', metal: '#C4D0DC', plinth: '#232830', glow: '#00E5FF' },
        glacier_white: { body: '#EEF3F8', rubber: '#374151', lid: '#2B323C', metal: '#B8C4D0', plinth: '#252B33', glow: '#38BDF8' },
        ember_coral: { body: '#D94B43', rubber: '#2A2528', lid: '#322C30', metal: '#D4A24C', plinth: '#2A2424', glow: '#FF9E2C' },
        sage_titanium: { body: '#4A7C63', rubber: '#262E2B', lid: '#2F3834', metal: '#B5C0C8', plinth: '#232926', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasDisplayPlinth ? 0.14 * S : 0;
    const padH = hasDisplayPlinth ? 0.012 * S : 0;
    const baseY = plinthH + padH;
    const rBody = 0.215 * S;
    const rBoot = rBody + 0.011 * S;
    const rSleeve = rBody + 0.008 * S;
    const rNeck = 0.132 * S;
    const rLid = 0.148 * S;
    const bootH = 0.135 * S;
    const vesselH = 0.74 * S * bottleHeight;
    const shoulderY = baseY + vesselH;
    const neckH = 0.075 * S;
    const neckTopY = shoulderY + neckH;
    const lidH = 0.145 * S;
    const lidTopY = neckTopY + lidH;
    const sleeveY0 = baseY + bootH + 0.06 * S;
    const sleeveY1 = baseY + vesselH * 0.56;

    const L = strictLayout({
        S,
        plinthW: 0.70 * S,
        plinthH: 0.14 * S,
        plinthD: 0.62 * S,
        padH,
        baseY,
        rBody,
        rBoot,
        rSleeve,
        rNeck,
        rLid,
        bootH,
        vesselH,
        shoulderY,
        neckH,
        neckTopY,
        lidH,
        lidMidY: neckTopY + lidH * 0.52,
        lidTopY,
        sleeveY0,
        sleeveY1,
        sleeveMidY: (sleeveY0 + sleeveY1) * 0.5,
        sleeveH: sleeveY1 - sleeveY0,
        badgeY: sleeveY1 + (shoulderY - sleeveY1) * 0.46,
        loopArchH: 0.22 * S,
        rMedallion: 0.078 * S,
        hasCarryLoop,
        hasDisplayPlinth
    });

    const matBody = makeMat('mat_bottle_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.68, hdrClearcoatRoughness: 0.18
    });
    const matRubber = makeMat('mat_bottle_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matLid = makeMat('mat_bottle_lid', 'secondary_trim', {
        color: pal.lid, roughness: 0.52, metalness: 0.05, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_bottle_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_bottle_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.82, metalness: 0.04, microKind: 'stone'
    });
    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
        color: '#9ADBF5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_bottle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bottle_body) matByName.mat_bottle_body.color.set(p.body);
        if (matByName.mat_bottle_rubber) matByName.mat_bottle_rubber.color.set(p.rubber);
        if (matByName.mat_bottle_lid) matByName.mat_bottle_lid.color.set(p.lid);
        if (matByName.mat_bottle_metal) matByName.mat_bottle_metal.color.set(p.metal);
        if (matByName.mat_bottle_plinth) matByName.mat_bottle_plinth.color.set(p.plinth);
        if (matByName.mat_bottle_glow) {
            matByName.mat_bottle_glow.color.set(g);
            setDayEmissive(matByName.mat_bottle_glow, g, 0.30);
            setNightEmissive(matByName.mat_bottle_glow, g, 1.45);
        }
    });

    const bottleGroupParts = [];

    if (L.hasDisplayPlinth) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const padGeo = makeLatheProfile([
            [0, 0],
            [L.rBoot + 0.036 * S, 0],
            [L.rBoot + 0.036 * S, L.padH * 0.72],
            [L.rBoot + 0.026 * S, L.padH],
            [0, L.padH]
        ], 28);
        const topPad = makeMesh('showcase_plinth_coaster', padGeo, matRubber);
        topPad.position.set(0, L.plinthH - 0.002 * S, 0);
        animGroup.add(topPad);

        const footGeo = makeRoundedBox(0.10 * S, 0.024 * S, 0.10 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.32 * S, 0.088 * S, 0.040 * S, 0.010 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_bottle_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('HYDRO-PRO 750ML', 34, 68, w - 68);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('24H COLD  |  12H HOT', 34, 118, w - 68);
        }, { width: 512, height: 150, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        addAutoCollider(plinth, { name: 'col_bottle_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    const bootGeo = makeLatheProfile([
        [0, 0],
        [L.rBoot - 0.022 * S, 0],
        [L.rBoot, 0.018 * S],
        [L.rBoot, L.bootH - 0.014 * S],
        [L.rBoot - 0.008 * S, L.bootH],
        [0, L.bootH]
    ], 32);
    const bootMesh = markNamedPart(makeMesh('bottle_silicone_boot', bootGeo, matRubber));
    bootMesh.position.set(0, L.baseY, 0);
    animGroup.add(bootMesh);
    bottleGroupParts.push(bootMesh);

    const bootRimGeo = new THREE.TorusGeometry(L.rBoot - 0.003 * S, 0.009 * S, 8, 32);
    const bootRim = makeMesh('bottle_boot_rim_ring', bootRimGeo, matMetal);
    bootRim.rotation.x = Math.PI * 0.5;
    bootRim.position.set(0, L.baseY + L.bootH - 0.004 * S, 0);
    animGroup.add(bootRim);
    bootRimGeo.dispose();

    const vesselGeo = makeLatheProfile([
        [0, 0.016 * S],
        [L.rBody - 0.016 * S, 0.016 * S],
        [L.rBody, 0.042 * S],
        [L.rBody, L.vesselH * 0.78],
        [L.rBody * 0.96, L.vesselH * 0.87],
        [L.rBody * 0.82, L.vesselH * 0.945],
        [L.rNeck + 0.012 * S, L.vesselH],
        [0, L.vesselH]
    ], 36);
    const vesselMesh = markNamedPart(makeMesh('bottle_main_vessel', vesselGeo, matBody));
    vesselMesh.position.set(0, L.baseY, 0);
    animGroup.add(vesselMesh);
    bottleGroupParts.push(vesselMesh);

    const sleeveGeo = makeLatheProfile([
        [0, 0],
        [L.rSleeve - 0.008 * S, 0],
        [L.rSleeve, 0.014 * S],
        [L.rSleeve, L.sleeveH - 0.014 * S],
        [L.rSleeve - 0.008 * S, L.sleeveH],
        [0, L.sleeveH]
    ], 32);
    const sleeveMesh = markNamedPart(makeMesh('bottle_grip_sleeve', sleeveGeo, matRubber));
    sleeveMesh.position.set(0, L.sleeveY0, 0);
    animGroup.add(sleeveMesh);

    const ribGeo = makeRoundedBox(0.016 * S, L.sleeveH * 0.78, 0.014 * S, 0.004 * S, 2, 2.4);
    const ribAnglesDeg = [46, 90, 134, -46, -90, -134];
    for (const [idx, deg] of ribAnglesDeg.entries()) {
        const rad = (deg * Math.PI) / 180;
        const rib = makeMesh(`bottle_grip_rib_${idx}`, ribGeo, matLid);
        rib.position.set(Math.sin(rad) * (L.rSleeve + 0.002 * S), L.sleeveMidY, Math.cos(rad) * (L.rSleeve + 0.002 * S));
        rib.rotation.y = rad;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const badgeHousing = markNamedPart(makeMesh('bottle_front_badge_frame', makeRoundedBox(0.185 * S, 0.135 * S, 0.032 * S, 0.012 * S, 2, 2.6), matMetal));
    badgeHousing.position.set(0, L.badgeY, L.rBody - 0.006 * S);
    animGroup.add(badgeHousing);

    const matBrandDecal = makeCanvasDecal('mat_bottle_brand_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151C26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#C4D0DC';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 52);
        ctx2d.lineTo(w * 0.66, 152);
        ctx2d.lineTo(w * 0.34, 152);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HYDRO', w * 0.5, 226, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('VACUUM 750ML', w * 0.5, 286, w - 64);
    }, { width: 512, height: 340, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });
    mountSurfaceDecal('bottle_front_brand_decal', badgeHousing, matBrandDecal, [0.155 * S, 0.105 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const gaugeH = L.sleeveH * 0.92;
    const gaugeW = 0.095 * S;
    const gaugeD = 0.032 * S;
    const gaugeBezel = markNamedPart(makeMesh('bottle_rear_gauge_frame', makeRecessedPanel(gaugeW, gaugeH, gaugeD, 0.015 * S, 0.015 * S, 0.005 * S), matMetal));
    gaugeBezel.rotation.y = Math.PI;
    gaugeBezel.position.set(0, L.sleeveMidY, -(L.rSleeve - 0.004 * S));
    animGroup.add(gaugeBezel);

    const matGaugeDecal = makeCanvasDecal('mat_bottle_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18222F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.28, h * 0.28, w * 0.18, h * 0.66);
        ctx2d.fillStyle = '#E5EEF8';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        const ticks = [['750', 0.18], ['500', 0.48], ['250', 0.78]];
        for (const [label, frac] of ticks) {
            const yPx = h * frac;
            ctx2d.fillRect(w * 0.14, yPx - 4, w * 0.34, 8);
            ctx2d.fillText(label, w * 0.54, yPx + 12, w * 0.42);
        }
    }, { width: 256, height: 512, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true });
    mountSurfaceDecal('bottle_rear_gauge_decal', gaugeBezel, matGaugeDecal, [gaugeW * 0.66, gaugeH * 0.84], {
        face: '-z', insideRecess: true, recessDepth: 0.013 * S, surfaceOffset: 0.003 * S, parent: animGroup
    });

    const gaugeGlass = makeMesh('bottle_rear_gauge_glass', makeRoundedBox(gaugeW * 0.64, gaugeH * 0.82, 0.006 * S, 0.002 * S, 1, 2.2), matGlass, false);
    gaugeGlass.position.set(0, L.sleeveMidY, -(L.rSleeve + 0.006 * S));
    animGroup.add(gaugeGlass);

    const neckGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rNeck + 0.016 * S, -0.012 * S],
        [L.rNeck + 0.016 * S, 0.018 * S],
        [L.rNeck, 0.026 * S],
        [L.rNeck, L.neckH + 0.010 * S],
        [0, L.neckH + 0.010 * S]
    ], 32);
    const neckCollar = markNamedPart(makeMesh('bottle_neck_collar', neckGeo, matMetal));
    neckCollar.position.set(0, L.shoulderY, 0);
    animGroup.add(neckCollar);

    const ledRingGeo = new THREE.TorusGeometry(L.rNeck + 0.011 * S, 0.010 * S, 10, 32);
    const ledRing = markNamedPart(makeMesh('bottle_led_ring', ledRingGeo, matGlow, false));
    ledRing.rotation.x = Math.PI * 0.5;
    ledRing.position.set(0, L.neckTopY - 0.006 * S, 0);
    animGroup.add(ledRing);
    ledRingGeo.dispose();

    const lidGeo = makeLatheProfile([
        [0, -0.008 * S],
        [L.rLid - 0.006 * S, -0.008 * S],
        [L.rLid, 0.008 * S],
        [L.rLid, L.lidH - 0.024 * S],
        [L.rLid - 0.018 * S, L.lidH],
        [0, L.lidH]
    ], 32);
    const lidBase = markNamedPart(makeMesh('bottle_lid_base', lidGeo, matLid));
    lidBase.position.set(0, L.neckTopY, 0);
    animGroup.add(lidBase);
    bottleGroupParts.push(lidBase);

    const knurlGeo = makeRoundedBox(0.018 * S, L.lidH * 0.62, 0.014 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 6; i++) {
        const ang = ((i * 60) + 30) * (Math.PI / 180);
        const knurl = makeMesh(`bottle_lid_knurl_${i}`, knurlGeo, matRubber);
        knurl.position.set(Math.sin(ang) * (L.rLid - 0.002 * S), L.lidMidY, Math.cos(ang) * (L.rLid - 0.002 * S));
        knurl.rotation.y = ang;
        animGroup.add(knurl);
    }
    knurlGeo.dispose();

    const thumbLatch = markNamedPart(makeMesh('bottle_thumb_latch', makeRoundedBox(0.062 * S, 0.036 * S, 0.024 * S, 0.008 * S, 2, 2.5), matMetal));
    thumbLatch.position.set(0, L.lidTopY - 0.032 * S, L.rLid - 0.004 * S);
    animGroup.add(thumbLatch);

    const spoutBase = makeMesh('bottle_spout_housing', makeRoundedBox(0.068 * S, 0.056 * S, 0.072 * S, 0.014 * S, 2, 2.5), matMetal);
    spoutBase.position.set(0, L.lidTopY + 0.018 * S, 0.034 * S);
    animGroup.add(spoutBase);

    const spoutLipGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.026 * S, 0.024 * S],
        [0.020 * S, 0.036 * S],
        [0, 0.036 * S]
    ], 18);
    const spoutLip = makeMesh('bottle_spout_lip', spoutLipGeo, matRubber);
    spoutLip.position.set(0, L.lidTopY + 0.036 * S, 0.038 * S);
    animGroup.add(spoutLip);

    const hingeBarrelGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.095 * S, 12);
    const hingeBarrel = makeMesh('bottle_hinge_knuckle', hingeBarrelGeo, matMetal);
    hingeBarrel.rotation.z = Math.PI * 0.5;
    hingeBarrel.position.set(0, L.lidTopY + 0.006 * S, -L.rLid * 0.56);
    animGroup.add(hingeBarrel);
    hingeBarrelGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidTopY + 0.006 * S, -L.rLid * 0.56], {
        role: 'hinge_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-115, 0] }
    }));

    const coverDome = markNamedPart(makeMesh('bottle_flip_cover_dome', makeRoundedBox(L.rLid * 1.48, 0.076 * S, L.rLid * 1.32, 0.024 * S, 3, 2.6), matLid));
    coverDome.position.set(0, 0.036 * S, L.rLid * 0.56);
    lidPivot.add(coverDome);
    bottleGroupParts.push(coverDome);

    const coverCatch = makeMesh('bottle_flip_cover_lip', makeRoundedBox(0.056 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.4), matMetal);
    coverCatch.position.set(0, 0.016 * S, L.rLid * 1.24);
    lidPivot.add(coverCatch);

    const medallionGeo = makeLatheProfile([
        [0, 0],
        [L.rMedallion, 0],
        [L.rMedallion, 0.010 * S],
        [L.rMedallion - 0.005 * S, 0.014 * S],
        [0, 0.014 * S]
    ], 24);
    const topMedallion = markNamedPart(makeMesh('bottle_top_cap_medallion', medallionGeo, matMetal));
    topMedallion.position.set(0, 0.070 * S, L.rLid * 0.56);
    lidPivot.add(topMedallion);

    const matTopCapDecal = makeCanvasDecal('mat_bottle_top_cap_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18202C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.24);
        ctx2d.lineTo(w * 0.68, h * 0.64);
        ctx2d.lineTo(w * 0.32, h * 0.64);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.0, nightUseAccent: true });
    mountSurfaceDecal('bottle_top_cap_emblem', topMedallion, matTopCapDecal, [L.rMedallion * 1.65, L.rMedallion * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: lidPivot
    });

    if (L.hasCarryLoop) {
        const lugGeo = makeRoundedBox(0.036 * S, 0.056 * S, 0.052 * S, 0.010 * S, 2, 2.5);
        const pinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.022 * S, 10);
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            const lug = makeMesh(`carry_lug_${side}`, lugGeo, matMetal);
            lug.position.set(sx * (L.rLid + 0.004 * S), L.lidMidY, 0);
            animGroup.add(lug);

            const pin = makeMesh(`carry_pin_${side}`, pinGeo, matRubber);
            pin.rotation.z = Math.PI * 0.5;
            pin.position.set(sx * (L.rLid + 0.020 * S), L.lidMidY, 0);
            animGroup.add(pin);
        }
        lugGeo.dispose();
        pinGeo.dispose();

        const carryLoopPivot = markNamedPart(mountPivotAtLocal('carry_loop_pivot', animGroup, [0, L.lidMidY, 0], {
            role: 'carry_handle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 45] }
        }));
        const carryLoopOffset = makeOffsetGroup(carryLoopPivot, 'carry_loop_offset', { rot: [-0.26, 0, 0] });

        const xSpan = L.rLid + 0.022 * S;
        const archH = L.lidH * 0.5 + 0.095 * S + L.loopArchH * 0.55;
        const loopPts = [
            [-xSpan, 0, 0],
            [-xSpan * 1.04, archH * 0.58, 0],
            [-xSpan * 0.62, archH * 0.96, 0],
            [0, archH * 1.04, 0],
            [xSpan * 0.62, archH * 0.96, 0],
            [xSpan * 1.04, archH * 0.58, 0],
            [xSpan, 0, 0]
        ];
        const loopGeo = makeTaperedTube(loopPts, 0.024 * S, 24, 12, {
            profile: 'strap', aspect: 0.42, widthHint: [0, 0, 1], capEnds: true
        });
        const loopMesh = markNamedPart(makeMesh('carry_loop_arch', loopGeo, matRubber));
        carryLoopOffset.add(loopMesh);
    }

    const topLabelY = L.lidTopY + (L.hasCarryLoop ? L.loopArchH + 0.16 * S : 0.20 * S);
    addSocket('label_anchor', animGroup, [0, topLabelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', animGroup, [0, L.sleeveMidY, 0], [0, 0, 0], { provides: 'prop_small' });

    addAutoCollider(bottleGroupParts, { name: 'col_bottle_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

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