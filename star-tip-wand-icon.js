// Asset: star_tip_wand_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Blueprint: 3-layer G2 rounded UI icon tile on matte rubber plinth with angled sculpted magic wand,
// spinning beveled 5-point star core, spiral brass ribbon, front spec plaque, and optional orbital sparkle halo.

export const meta = {
    id: 'star_tip_wand_icon',
    name: 'Star Tip Wand Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'wand', 'star', 'magic', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'magic_violet', options: ['magic_violet', 'saas_gold', 'frost_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.26, step: 0.04 },
        hasOrbitSparkles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Magic Violet Hero', values: { colorway: 'magic_violet', accentColor: '', extrudeDepth: 0.18, hasOrbitSparkles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Frost Icon', values: { colorway: 'frost_cyan', accentColor: '', extrudeDepth: 0.14, hasOrbitSparkles: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Wand', values: { colorway: 'saas_gold', accentColor: '', extrudeDepth: 0.26, hasOrbitSparkles: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Starlight Night Glow', values: { colorway: 'magic_violet', accentColor: '#00E5FF', extrudeDepth: 0.22, hasOrbitSparkles: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Gold Plaque', values: { colorway: 'saas_gold', accentColor: '#FF9E2C', extrudeDepth: 0.22, hasOrbitSparkles: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['sparkle_brush_icon', 'magic_hat_icon', 'crystal_gem_badge', 'color_palette_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['magic_violet', 'saas_gold', 'frost_cyan'], 'magic_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.26, 0.18);
    const hasOrbitSparkles = options.hasOrbitSparkles !== undefined ? Boolean(options.hasOrbitSparkles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasOrbitSparkles, nightMode, scale: S });

    const PALETTES = {
        magic_violet: { frame: '#EDE8F5', shaft: '#6B4EE6', metal: '#D4A24C', plinth: '#232634', glow: '#FFD166' },
        saas_gold: { frame: '#F5EFE6', shaft: '#2F6FD6', metal: '#D4A24C', plinth: '#262320', glow: '#FF9E2C' },
        frost_cyan: { frame: '#E8F4F8', shaft: '#2E7D8A', metal: '#B8C4D0', plinth: '#1E2832', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.magic_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH: 0.15 * S,
        plinthD: 0.54 * S,
        stemH: 0.20 * S,
        tileW: 0.72 * S,
        tileH: 0.72 * S,
        tileD: extrudeDepth * S,
        tileY: (0.15 + 0.18 + 0.36) * S,
        wandLen: 0.42 * S,
        wandTiltRad: -0.66,
        rShaftBot: 0.036 * S,
        rShaftTop: 0.022 * S,
        rStarOuter: 0.165 * S,
        rStarInner: 0.072 * S,
        rOrbit: 0.49 * S
    });

    const matFrame = makeMat('mat_wand_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.32, metalness: 0.08, hdrClearcoat: 0.60
    });
    const matShaft = makeMat('mat_wand_shaft', 'cloth_accent', {
        color: pal.shaft, roughness: 0.42, metalness: 0.06, hdrClearcoat: 0.35
    });
    const matMetal = makeMat('mat_wand_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_wand_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_wand_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.magic_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wand_frame) matByName.mat_wand_frame.color.set(p.frame);
        if (matByName.mat_wand_shaft) matByName.mat_wand_shaft.color.set(p.shaft);
        if (matByName.mat_wand_metal) matByName.mat_wand_metal.color.set(p.metal);
        if (matByName.mat_wand_plinth) matByName.mat_wand_plinth.color.set(p.plinth);
        if (matByName.mat_wand_glow) {
            matByName.mat_wand_glow.color.set(g);
            setDayEmissive(matByName.mat_wand_glow, g, 0.35);
            setNightEmissive(matByName.mat_wand_glow, g, 1.45);
        }
    });

    const makeStar2D = (points, rOut, rIn) => {
        const pts = [];
        for (let i = 0; i < points * 2; i++) {
            const ang = (i * Math.PI) / points + Math.PI * 0.5;
            const r = i % 2 === 0 ? rOut : rIn;
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    // 1. Matte rubber plinth, stepped trim & corner feet
    const plinth = markNamedPart(makeMesh(
        'showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.038 * S, 3, 2.6),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTrim = makeMesh(
        'showcase_plinth_trim',
        makeRoundedBox(L.plinthW * 0.86, 0.026 * S, L.plinthD * 0.84, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    );
    plinthTrim.position.set(0, L.plinthH + 0.008 * S, 0);
    animGroup.add(plinthTrim);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // 2. Front plaque console mounted flush on plinth +Z face
    const plaqueHousing = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.094 * S, 0.042 * S, 0.012 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_wand_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121521';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        // Star emblem on left
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        const cx = 66, cy = h * 0.5;
        for (let i = 0; i < 10; i++) {
            const a = (i * Math.PI) / 5 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? 30 : 13;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('MAGIC WAND', 118, 78, w - 142);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(118, 98, 220, 14);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 3. Sculpted pedestal stem & collars
    const stem = makeMesh(
        'showcase_stem',
        makeRoundedBox(0.14 * S, L.stemH, 0.14 * S, 0.026 * S, 2, 2.5),
        matMetal
    );
    stem.position.set(0, L.plinthH + L.stemH * 0.48, 0);
    animGroup.add(stem);

    const collarGeo = makeRoundedBox(0.22 * S, 0.036 * S, 0.22 * S, 0.014 * S, 2, roleProfile.smoothness);
    const collarBot = makeMesh('showcase_stem_collar_bot', collarGeo, matFrame);
    collarBot.position.set(0, L.plinthH + 0.026 * S, 0);
    const collarTop = makeMesh('showcase_stem_collar_top', collarGeo, matFrame);
    collarTop.position.set(0, L.plinthH + L.stemH - 0.016 * S, 0);
    animGroup.add(collarBot, collarTop);
    collarGeo.dispose();

    // 4. 3-Layer Icon Tile Frame (Front cavity + Rear recessed bay + Side fins + Studs)
    const tileFrame = markNamedPart(makeMesh(
        'icon_tile_frame',
        makeRoundedBox(L.tileW, L.tileH, L.tileD, 0.11 * S, 3, 2.6),
        matFrame
    ));
    tileFrame.position.set(0, L.tileY, 0);
    animGroup.add(tileFrame);

    const tileCavity = makeMesh(
        'icon_tile_cavity',
        makeRecessedPanel(L.tileW * 0.80, L.tileH * 0.80, 0.052 * S, 0.038 * S, 0.034 * S, 0.008 * S),
        matPlinth
    );
    tileCavity.position.set(0, L.tileY, L.tileD * 0.5 - 0.014 * S);
    animGroup.add(tileCavity);

    const rearBay = makeMesh(
        'icon_rear_bay',
        makeRecessedPanel(L.tileW * 0.62, L.tileH * 0.48, 0.044 * S, 0.032 * S, 0.026 * S, 0.007 * S),
        matPlinth
    );
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.tileY, -L.tileD * 0.5 + 0.012 * S);
    animGroup.add(rearBay);

    const rearRibGeo = makeRoundedBox(0.032 * S, L.tileH * 0.34, 0.024 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`icon_rear_rib_${sx > 0 ? 'l' : 'r'}`, rearRibGeo, matMetal);
        rib.position.set(sx * (L.tileW * 0.14), L.tileY, -L.tileD * 0.5 - 0.004 * S);
        animGroup.add(rib);

        const sideFin = makeMesh(
            `icon_side_fin_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.038 * S, L.tileH * 0.44, 0.048 * S, 0.012 * S, 2, roleProfile.smoothness),
            matMetal
        );
        sideFin.position.set(sx * (L.tileW * 0.5 + 0.012 * S), L.tileY, 0);
        animGroup.add(sideFin);
    }
    rearRibGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const stud = makeMesh(`icon_front_stud_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, studGeo, matMetal);
            stud.position.set(sx * (L.tileW * 0.41), L.tileY + sy * (L.tileH * 0.41), L.tileD * 0.5 + 0.004 * S);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // 5. Sculpted Diagonal Star-Tip Magic Wand (proud of cavity + solid cradle standoffs)
    const wandZ = L.tileD * 0.5 + 0.044 * S;
    const wandGroup = markNamedPart(makeGroup('wand_hero_assembly'));
    wandGroup.position.set(-0.02 * S, L.tileY - 0.02 * S, wandZ);
    wandGroup.rotation.z = L.wandTiltRad;
    animGroup.add(wandGroup);

    // Sculpted tapered wand shaft via watertight makeLatheProfile
    const shaftSeg = lodSeg(16, 10);
    const shaftY0 = -L.wandLen * 0.55;
    const shaftY1 = L.wandLen * 0.45;
    const shaftGeo = makeLatheProfile([
        [0, shaftY0],
        [L.rShaftBot * 0.72, shaftY0],
        [L.rShaftBot, shaftY0 + 0.03 * S],
        [L.rShaftBot * 0.92, shaftY0 + L.wandLen * 0.32],
        [(L.rShaftBot + L.rShaftTop) * 0.48, shaftY0 + L.wandLen * 0.65],
        [L.rShaftTop, shaftY1 - 0.02 * S],
        [L.rShaftTop * 0.85, shaftY1],
        [0, shaftY1]
    ], shaftSeg);
    const wandShaft = markNamedPart(makeMesh('wand_shaft', shaftGeo, matShaft));
    wandGroup.add(wandShaft);

    // Spiral gilded ribbon wrapped cleanly around wand shaft
    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => L.rShaftBot * (1 - t) + L.rShaftTop * t + 0.002 * S,
        shaftY0 + 0.06 * S,
        shaftY1 - 0.05 * S,
        { turns: 2.5, samples: 40, thickness: 0.008 * S, width: 0.018 * S, embed: 0.002 * S, profile: 'strap' }
    );
    wandGroup.add(makeMesh('wand_spiral_ribbon', ribbonGeo, matMetal));

    // Pommel cap, grip collars & neck ferrule
    const pommelGeo = makeLatheProfile([
        [0, -0.042 * S],
        [L.rShaftBot * 1.18, -0.022 * S],
        [L.rShaftBot * 1.28, 0],
        [L.rShaftBot * 1.05, 0.024 * S],
        [0, 0.026 * S]
    ], shaftSeg);
    const pommelCap = makeMesh('wand_pommel_cap', pommelGeo, matMetal);
    pommelCap.position.set(0, shaftY0 - 0.005 * S, 0);
    wandGroup.add(pommelCap);

    const ringCollarGeo = makeLatheProfile([
        [0, -0.014 * S],
        [L.rShaftBot * 1.16, -0.012 * S],
        [L.rShaftBot * 1.22, 0],
        [L.rShaftBot * 1.16, 0.012 * S],
        [0, 0.014 * S]
    ], shaftSeg);
    const gripRingBot = makeMesh('wand_grip_ring_bot', ringCollarGeo, matMetal);
    gripRingBot.position.set(0, shaftY0 + 0.055 * S, 0);
    const gripRingTop = makeMesh('wand_grip_ring_top', ringCollarGeo, matMetal);
    gripRingTop.position.set(0, shaftY0 + 0.145 * S, 0);
    gripRingTop.scale.set(0.90, 0.90, 0.90);
    wandGroup.add(gripRingBot, gripRingTop);
    ringCollarGeo.dispose();

    const ferruleGeo = makeLatheProfile([
        [0, -0.026 * S],
        [L.rShaftTop * 1.35, -0.020 * S],
        [L.rShaftTop * 1.65, 0.004 * S],
        [L.rShaftTop * 1.40, 0.026 * S],
        [0, 0.028 * S]
    ], shaftSeg);
    const neckFerrule = makeMesh('wand_neck_ferrule', ferruleGeo, matMetal);
    neckFerrule.position.set(0, shaftY1 - 0.006 * S, 0);
    wandGroup.add(neckFerrule);

    // Solid metallic mounting standoffs anchoring the wand cleanly into the tile cavity
    const cosT = Math.cos(L.wandTiltRad);
    const sinT = Math.sin(L.wandTiltRad);
    const wandToWorld = (ly) => [
        -0.02 * S - ly * sinT,
        L.tileY - 0.02 * S + ly * cosT,
        wandZ
    ];
    const pBotW = wandToWorld(shaftY0 + 0.09 * S);
    const pTopW = wandToWorld(shaftY1 - 0.06 * S);
    makeStrutBetween('wand_cradle_bot', [pBotW[0], pBotW[1], L.tileD * 0.5 - 0.022 * S], pBotW, 0.016 * S, matMetal, { embed: 0.015 * S, parent: animGroup });
    makeStrutBetween('wand_cradle_top', [pTopW[0], pTopW[1], L.tileD * 0.5 - 0.022 * S], pTopW, 0.015 * S, matMetal, { embed: 0.015 * S, parent: animGroup });

    // Spinning 5-point Star Tip Energy Core on core_pivot (parented to animGroup at exact wand tip world position)
    const starTipWorld = wandToWorld(shaftY1 + L.rStarInner * 0.82);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, starTipWorld, {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0.006 * S, bobHz: 0.9 }
    }));

    const starPts = makeStar2D(5, L.rStarOuter, L.rStarInner);
    const starOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.048 * S, 0.012 * S, {
        axis: 'z', bevelSegments: 3, cornerRadius: 0.008 * S
    }));
    const starOuter = markNamedPart(makeMesh('wand_star_outer', starOuterGeo, matMetal));
    corePivot.add(starOuter);

    const starCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const starCoreGem = markNamedPart(makeMesh('wand_star_core_gem', starCoreGeo, matGlow, false));
    starCoreGem.position.set(0, 0, 0.026 * S);
    starCoreGem.scale.set(1.0, 1.0, 0.58);
    corePivot.add(starCoreGem);

    const starRearCap = makeMesh('wand_star_rear_cap', makeRoundedBox(0.085 * S, 0.085 * S, 0.024 * S, 0.014 * S, 2, 2.5), matShaft);
    starRearCap.position.set(0, 0, -0.022 * S);
    corePivot.add(starRearCap);

    // Two floating VFX accent sparkles framing the star tip
    const sparkle4Pts = makeStar2D(4, 0.042 * S, 0.015 * S);
    const sparkleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sparkle4Pts, 0.018 * S, 0.004 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.003 * S
    }));
    const spA = makeMesh('wand_accent_sparkle_a', sparkleGeo, matGlow, false);
    spA.position.set(starTipWorld[0] - 0.21 * S, starTipWorld[1] + 0.12 * S, wandZ + 0.015 * S);
    spA.userData.allowFloat = true;
    const spB = makeMesh('wand_accent_sparkle_b', sparkleGeo, matGlow, false);
    spB.position.set(starTipWorld[0] + 0.16 * S, starTipWorld[1] - 0.17 * S, wandZ + 0.012 * S);
    spB.scale.set(0.75, 0.75, 0.75);
    spB.userData.allowFloat = true;
    animGroup.add(spA, spB);
    sparkleGeo.dispose();

    // 6. Optional Orbital Sparkle Halo Ring (structure knob)
    if (hasOrbitSparkles) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.tileY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringHolder = makeGroup('orbit_ring_tilted_holder');
        ringHolder.rotation.set(0.42, 0, 0.24);
        ringPivot.add(ringHolder);

        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, lodSeg(32, 18));
        ringHolder.add(makeMesh('showcase_orbit_ring', ringGeo, matMetal));
        ringGeo.dispose();

        const satGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + 0.4;
            const sat = makeMesh(`orbit_sparkle_${i}`, satGeo, matGlow, false);
            sat.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0);
            ringHolder.add(sat);
        }
        satGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.tileY + L.tileH * 0.5 + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_star_wand_icon', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}