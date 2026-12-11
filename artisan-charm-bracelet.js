// Asset: artisan_charm_bracelet | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted hinged gemstone cuff bracelet on a velvet jewelry showcase pedestal with 512px hallmark plaque.

export const meta = {
    id: 'artisan_charm_bracelet',
    name: 'Artisan Gemstone Charm Bracelet',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'jewelry_display', 'hinged_clasp'],
    sceneTags: ['bracelet', 'jewelry', 'bangle', 'luxury', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'rose_blush', 'obsidian_silver'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bandThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        gemCount: { type: 'number', group: 'structure', default: 5, min: 1, max: 7, step: 2 },
        hasCharmPendant: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Gold Sapphire', values: { colorway: 'royal_gold', accentColor: '', bandThickness: 1.0, gemCount: 5, hasCharmPendant: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Rose Cuff', values: { colorway: 'rose_blush', accentColor: '', bandThickness: 0.75, gemCount: 1, hasCharmPendant: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Imperial Bangle', values: { colorway: 'royal_gold', accentColor: '', bandThickness: 1.25, gemCount: 7, hasCharmPendant: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Obsidian Cyan Night', values: { colorway: 'obsidian_silver', accentColor: '#00E5FF', bandThickness: 1.05, gemCount: 5, hasCharmPendant: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ruby Trio Bangle', values: { colorway: 'rose_blush', accentColor: '#FF3B6B', bandThickness: 1.15, gemCount: 3, hasCharmPendant: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['luxury_signet_ring', 'velvet_jewelry_box', 'pendant_locket_necklace', 'artisan_dress_watch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_gold', 'rose_blush', 'obsidian_silver'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bandThickness = clamp(options.bandThickness, 0.75, 1.3, 1.0);
    const rawGemCount = clampInt(options.gemCount, 1, 7, 5);
    const gemCount = rawGemCount % 2 === 0 ? rawGemCount + 1 : rawGemCount;
    const hasCharmPendant = options.hasCharmPendant !== undefined ? Boolean(options.hasCharmPendant) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bandThickness, gemCount, hasCharmPendant, nightMode, scale: S });

    const PALETTES = {
        royal_gold: { metal: '#D4A24C', trim: '#8F6B2E', velvet: '#1F2B48', plinth: '#4E321C', pearl: '#FFF6E5', gem: '#2F6FD6' },
        rose_blush: { metal: '#D98C7A', trim: '#8C5248', velvet: '#4A2232', plinth: '#5A3628', pearl: '#FFF2EA', gem: '#FF3B6B' },
        obsidian_silver: { metal: '#B8C4D0', trim: '#4A5462', velvet: '#1D222B', plinth: '#252A34', pearl: '#EEF5FB', gem: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const bandThick = 0.036 * S * bandThickness;
    const bandW = 0.104 * S * bandThickness;
    const rRing = 0.285 * S;
    const rInner = rRing - bandThick * 0.5;
    const plinthH = 0.14 * S;
    const collarH = 0.034 * S;

    const L = strictLayout({
        S,
        bandThickness,
        gemCount,
        plinthW: 0.76 * S,
        plinthH,
        plinthD: 0.56 * S,
        collarH,
        trayH: 0.044 * S,
        rRing,
        rInner,
        bandThick,
        bandW,
        rDrum: rInner + 0.006 * S,
        drumHalfLen: bandW * 0.5 + 0.038 * S,
        bangleCenterY: plinthH + collarH + 0.44 * S,
        tiltRad: -0.32,
        rBead: 0.013 * S * Math.min(1.15, bandThickness),
        rHeroGem: 0.056 * S * bandThickness,
        rSideGem: 0.032 * S * bandThickness
    });

    const matMetal = makeMat('mat_bracelet_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.45
    });
    const matTrim = makeMat('mat_bracelet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82
    });
    const matVelvet = makeMat('mat_bracelet_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlinth = makeMat('mat_bracelet_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.68, metalness: 0.04, microKind: 'wood'
    });
    const matPearl = makeMat('mat_bracelet_pearl', 'glass_clear', {
        color: pal.pearl, roughness: 0.14, metalness: 0.08, hdrClearcoat: 0.85
    });
    const matGem = makeMat('mat_bracelet_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_bracelet_metal) matByName.mat_bracelet_metal.color.set(p.metal);
        if (matByName.mat_bracelet_trim) matByName.mat_bracelet_trim.color.set(p.trim);
        if (matByName.mat_bracelet_velvet) matByName.mat_bracelet_velvet.color.set(p.velvet);
        if (matByName.mat_bracelet_plinth) matByName.mat_bracelet_plinth.color.set(p.plinth);
        if (matByName.mat_bracelet_pearl) matByName.mat_bracelet_pearl.color.set(p.pearl);
        if (matByName.mat_bracelet_gem) {
            matByName.mat_bracelet_gem.color.set(g);
            setDayEmissive(matByName.mat_bracelet_gem, g, 0.28);
            setNightEmissive(matByName.mat_bracelet_gem, g, 1.45);
        }
    });

    // 1. Stepped Showcase Pedestal & 512px Hallmark Plaque
    const plinthBase = markNamedPart(makeMesh(
        'showcase_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
    animGroup.add(plinthBase);

    const plinthCollar = markNamedPart(makeMesh(
        'showcase_plinth_collar',
        makeRoundedBox(L.plinthW - 0.036 * S, L.collarH, L.plinthD - 0.036 * S, 0.014 * S, 2, 2.5),
        matMetal
    ));
    plinthCollar.position.set(0, L.plinthH + 0.018 * S + L.collarH * 0.5 - 0.006 * S, 0);
    animGroup.add(plinthCollar);

    const velvetTray = markNamedPart(makeMesh(
        'showcase_velvet_tray',
        makeRecessedPanel(L.plinthW * 0.84, L.trayH, L.plinthD * 0.80, 0.036 * S, 0.024 * S, 0.008 * S, { upAxis: '+y' }),
        matVelvet
    ));
    velvetTray.position.set(0, L.plinthH + L.collarH + L.trayH * 0.5 + 0.004 * S, 0);
    animGroup.add(velvetTray);

    const footGeo = makeRoundedBox(0.095 * S, 0.026 * S, 0.095 * S, 0.010 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.32 * S, 0.086 * S, 0.038 * S, 0.010 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_bracelet_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = gemHex;
        ctx2d.beginPath();
        ctx2d.moveTo(64, h * 0.5 - 26);
        ctx2d.lineTo(88, h * 0.5);
        ctx2d.lineTo(64, h * 0.5 + 26);
        ctx2d.lineTo(40, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ATELIER 18K', 112, h * 0.40, w - 140);
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = '600 24px sans-serif';
        ctx2d.fillText('HANDCRAFTED CUFF', 112, h * 0.72, w - 140);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaque, [0.27 * S, 0.062 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPlate = makeMesh(
        'showcase_rear_serial_plate',
        makeRecessedPanel(0.26 * S, 0.068 * S, 0.026 * S, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
        matTrim
    );
    mountOnBounds(rearPlate, plinthBase, '-z', 0.008 * S, [0, 0, 0], animGroup);

    // 2. Sculpted Brass Display Stand & Rear Easel Support
    const trayTopY = L.plinthH + L.collarH + 0.012 * S;
    const standColH = 0.24 * S;
    const standColGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.024 * S], [0.044 * S, 0.048 * S],
        [0.032 * S, standColH * 0.55], [0.046 * S, standColH - 0.022 * S],
        [0.052 * S, standColH], [0, standColH]
    ], 16));
    const standColumn = markNamedPart(makeMesh('stand_pedestal_column', standColGeo, matMetal));
    standColumn.position.set(0, trayTopY, -0.095 * S);
    animGroup.add(standColumn);
    standColGeo.dispose();

    const rearHubY = L.bangleCenterY - L.drumHalfLen * Math.sin(L.tiltRad);
    const rearHubZ = -L.drumHalfLen * Math.cos(L.tiltRad);
    makeStrutBetween(
        'stand_easel_arm',
        [0, trayTopY + standColH - 0.015 * S, -0.095 * S],
        [0, rearHubY, rearHubZ],
        [0.026 * S, 0.022 * S],
        matMetal,
        { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
    );
    makeStrutBetween(
        'stand_rear_brace',
        [0, trayTopY + 0.015 * S, -0.21 * S],
        [0, trayTopY + standColH * 0.72, -0.095 * S],
        [0.016 * S, 0.014 * S],
        matTrim,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    // 3. Tilted Velvet Display Drum & Hero Bangle Assembly
    const displayOffset = makeOffsetGroup(animGroup, 'bracelet_display_offset', {
        rot: [L.tiltRad, 0, 0],
        pos: [0, L.bangleCenterY, 0]
    });

    const drumGeo = makeLatheProfile([
        [0, -L.drumHalfLen],
        [L.rDrum * 0.86, -L.drumHalfLen],
        [L.rDrum, -L.drumHalfLen + 0.024 * S],
        [L.rDrum, L.drumHalfLen - 0.026 * S],
        [L.rDrum * 0.88, L.drumHalfLen],
        [0, L.drumHalfLen + 0.020 * S]
    ], 24);
    drumGeo.rotateX(Math.PI * 0.5);
    const velvetDrum = markNamedPart(makeMesh('stand_velvet_drum', drumGeo, matVelvet));
    displayOffset.add(velvetDrum);
    drumGeo.dispose();

    const drumRearCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.drumHalfLen - 0.016 * S],
        [L.rDrum * 0.56, -L.drumHalfLen - 0.016 * S],
        [L.rDrum * 0.62, -L.drumHalfLen + 0.008 * S],
        [0, -L.drumHalfLen + 0.008 * S]
    ], 16));
    drumRearCapGeo.rotateX(Math.PI * 0.5);
    displayOffset.add(makeMesh('stand_drum_rear_cap', drumRearCapGeo, matMetal));
    drumRearCapGeo.dispose();

    const frontStudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.drumHalfLen + 0.008 * S],
        [0.044 * S, L.drumHalfLen + 0.012 * S],
        [0.036 * S, L.drumHalfLen + 0.028 * S],
        [0, L.drumHalfLen + 0.032 * S]
    ], 14));
    frontStudGeo.rotateX(Math.PI * 0.5);
    displayOffset.add(makeMesh('stand_drum_front_button', frontStudGeo, matMetal));
    frontStudGeo.dispose();

    // 4. Sculpted Main Cuff Bangle & Twin Rim Rails
    const ringPts = [];
    const ringSegs = 36;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        ringPts.push([Math.cos(a) * L.rRing, Math.sin(a) * L.rRing, 0]);
    }
    const bandGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, L.bandThick * 0.5, ringSegs, 10, {
        profile: 'strap', closed: true, aspect: L.bandW / L.bandThick, widthHint: [0, 0, 1]
    }));
    const mainBand = markNamedPart(makeMesh('bracelet_main_band', bandGeo, matMetal));
    displayOffset.add(mainBand);
    bandGeo.dispose();

    for (const [tag, zSign] of [['front', 1], ['back', -1]]) {
        const railPts = [];
        const rRail = L.rRing + L.bandThick * 0.24;
        const zRail = zSign * (L.bandW * 0.44);
        for (let i = 0; i < 28; i++) {
            const a = (i / 28) * Math.PI * 2;
            railPts.push([Math.cos(a) * rRail, Math.sin(a) * rRail, zRail]);
        }
        const railGeo = makeTaperedTube(railPts, 0.009 * S * bandThickness, 28, 6, { profile: 'round', closed: true });
        displayOffset.add(markNamedPart(makeMesh(`bracelet_rim_rail_${tag}`, railGeo, matTrim)));
        railGeo.dispose();
    }

    // 5. Milgrain Pearl/Accent Beads Around Lower & Side Rim
    const beadGeo = new THREE.SphereGeometry(L.rBead, 8, 6);
    const beadAnglesDeg = [142, 162, 200, 224, 248, 292, 316, 340, 18, 38];
    const rBeadRing = L.rRing + L.bandThick * 0.46;
    for (let i = 0; i < beadAnglesDeg.length; i++) {
        const rad = (beadAnglesDeg[i] * Math.PI) / 180;
        const bead = makeMesh(`bracelet_accent_bead_${i + 1}`, beadGeo, matPearl);
        bead.position.set(Math.cos(rad) * rBeadRing, Math.sin(rad) * rBeadRing, 0);
        displayOffset.add(bead);
    }
    beadGeo.dispose();

    // 6. Left-Side Sculpted Hinge Knuckle (9 o'clock)
    const hingeBase = markNamedPart(makeMesh(
        'bracelet_hinge_knuckle',
        makeRoundedBox(0.044 * S * bandThickness, 0.054 * S * bandThickness, L.bandW * 1.12, 0.010 * S, 2, 2.5),
        matTrim
    ));
    hingeBase.position.set(-(L.rRing + L.bandThick * 0.18), 0, 0);
    displayOffset.add(hingeBase);

    const pinGeo = new THREE.CylinderGeometry(0.011 * S * bandThickness, 0.011 * S * bandThickness, L.bandW * 1.24, 8);
    pinGeo.rotateX(Math.PI * 0.5);
    const hingePin = makeMesh('bracelet_hinge_pin', pinGeo, matMetal);
    hingePin.position.set(-(L.rRing + L.bandThick * 0.34), 0, 0);
    displayOffset.add(hingePin);
    pinGeo.dispose();

    // 7. Right-Side Articulated Box Clasp & Safety Catch (3 o'clock)
    const claspPivot = markNamedPart(mountPivotAtLocal('clasp_pivot', displayOffset, [L.rRing + L.bandThick * 0.12, 0, 0], {
        role: 'clasp_latch', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-45, 0] }
    }));
    const claspBody = makeMesh(
        'bracelet_clasp_housing',
        makeRoundedBox(0.048 * S * bandThickness, 0.072 * S * bandThickness, L.bandW * 1.16, 0.012 * S, 2, 2.5),
        matMetal
    );
    claspBody.position.set(0.012 * S * bandThickness, 0, 0);
    const claspButton = makeMesh(
        'bracelet_clasp_button',
        makeRoundedBox(0.022 * S * bandThickness, 0.032 * S * bandThickness, 0.036 * S * bandThickness, 0.006 * S, 2, 2.5),
        matTrim
    );
    claspButton.position.set(0.036 * S * bandThickness, 0, 0);
    const claspSafety = makeMesh(
        'bracelet_clasp_safety_catch',
        makeRoundedBox(0.018 * S * bandThickness, 0.044 * S * bandThickness, 0.016 * S * bandThickness, 0.005 * S, 1, 2.4),
        matTrim
    );
    claspSafety.position.set(0.024 * S * bandThickness, -0.044 * S * bandThickness, L.bandW * 0.48);
    claspPivot.add(claspBody, claspButton, claspSafety);

    // 8. Hero Crown Centerpiece Bezel & Faceted Gemstone (12 o'clock)
    const crownY = L.rRing + L.bandThick * 0.42;
    const crownBezelBase = markNamedPart(makeMesh(
        'bracelet_crown_bezel_base',
        bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rHeroGem * 1.24, 0], [L.rHeroGem * 1.32, 0.028 * S * bandThickness],
            [L.rHeroGem * 1.08, 0.046 * S * bandThickness], [0, 0.032 * S * bandThickness]
        ], 8)),
        matMetal
    ));
    crownBezelBase.position.set(0, crownY - 0.010 * S, 0);
    displayOffset.add(crownBezelBase);

    const prongGeo = makeRoundedBox(0.016 * S * bandThickness, 0.056 * S * bandThickness, 0.016 * S * bandThickness, 0.005 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const prong = makeMesh(`bracelet_crown_prong_${i + 1}`, prongGeo, matTrim);
        prong.position.set(Math.cos(a) * L.rHeroGem * 1.04, crownY + 0.024 * S * bandThickness, Math.sin(a) * L.rHeroGem * 1.04);
        displayOffset.add(prong);
    }
    prongGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', displayOffset, [0, crownY + 0.042 * S * bandThickness, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
    }));
    const heroGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHeroGem, 0)));
    heroGemGeo.scale(1.12, 0.82, 1.05);
    corePivot.add(markNamedPart(makeMesh('bracelet_crown_hero_gem', heroGemGeo, matGem, false)));
    heroGemGeo.dispose();

    // 9. Parametric Side Gemstones Along Upper Arc (gemCount: 1, 3, 5, 7)
    const sidePairs = Math.floor((L.gemCount - 1) * 0.5);
    if (sidePairs > 0) {
        const sideBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rSideGem * 1.25, 0], [L.rSideGem * 1.30, 0.022 * S * bandThickness],
            [L.rSideGem * 1.02, 0.032 * S * bandThickness], [0, 0.020 * S * bandThickness]
        ], 8));
        const sideGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSideGem, 0)));
        sideGemGeo.scale(1.0, 0.78, 1.0);

        for (let p = 1; p <= sidePairs; p++) {
            const stepDeg = p * 26;
            for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
                const rad = ((90 + sgn * stepDeg) * Math.PI) / 180;
                const rPos = L.rRing + L.bandThick * 0.38;
                const mountGrp = makeOffsetGroup(displayOffset, `side_gem_offset_${p}_${sideTag}`, {
                    rot: [0, 0, rad - Math.PI * 0.5],
                    pos: [Math.cos(rad) * rPos, Math.sin(rad) * rPos, 0]
                });
                const bezel = makeMesh(`bracelet_side_bezel_${p}_${sideTag}`, sideBezelGeo, matMetal);
                bezel.position.set(0, -0.006 * S, 0);
                const gem = makeMesh(`bracelet_side_gem_${p}_${sideTag}`, sideGemGeo, matGem, false);
                gem.position.set(0, 0.026 * S * bandThickness, 0);
                mountGrp.add(bezel, gem);
            }
        }
        sideBezelGeo.dispose();
        sideGemGeo.dispose();
    }

    // 10. Optional Articulated Hanging Charm Pendant (6 o'clock)
    if (hasCharmPendant) {
        const charmAnchorY = -(L.rRing + L.bandThick * 0.44);
        const charmPivot = markNamedPart(mountPivotAtLocal('charm_pivot', displayOffset, [0, charmAnchorY, 0], {
            role: 'pendant_charm', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-30, 30] },
            idleMotion: { swayAmpDeg: 5, swayHz: 0.65 }
        }));

        const bailGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 14);
        const bailMesh = makeMesh('bracelet_charm_bail', bailGeo, matMetal);
        bailMesh.rotation.y = Math.PI * 0.5;
        bailMesh.position.set(0, -0.012 * S, 0);
        bailGeo.dispose();

        const charmFrameGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S], [0.052 * S, -0.014 * S], [0.058 * S, 0],
            [0.052 * S, 0.014 * S], [0, 0.014 * S]
        ], 8));
        charmFrameGeo.rotateX(Math.PI * 0.5);
        const charmFrame = markNamedPart(makeMesh('bracelet_charm_medallion', charmFrameGeo, matMetal));
        charmFrame.position.set(0, -0.072 * S, 0);
        charmFrameGeo.dispose();

        const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
        charmGemGeo.scale(1.0, 1.0, 0.65);
        const charmGem = makeMesh('bracelet_charm_gem', charmGemGeo, matGem, false);
        charmGem.position.set(0, -0.072 * S, 0.010 * S);
        charmGemGeo.dispose();

        const charmBackDisc = makeMesh(
            'bracelet_charm_back_disc',
            makeRoundedBox(0.056 * S, 0.056 * S, 0.008 * S, 0.016 * S, 1, 2.4),
            matTrim
        );
        charmBackDisc.position.set(0, -0.072 * S, -0.012 * S);

        charmPivot.add(bailMesh, charmFrame, charmGem, charmBackDisc);
    }

    addSocket('label_anchor', animGroup, [0, L.bangleCenterY + L.rRing + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_bracelet_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}