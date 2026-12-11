// Asset: pirate_brass_spyglass | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'pirate_brass_spyglass',
    name: 'Pirate Brass Spyglass',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'telescoping_optic', 'nautical_navigation'],
    sceneTags: ['pirate', 'spyglass', 'telescope', 'brass', 'nautical', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extendRatio: { type: 'number', group: 'proportion', default: 0.75, min: 0.15, max: 1.0, step: 0.05 },
        hasDeckStand: { type: 'boolean', group: 'structure', default: true },
        hasCompassSight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Captain Brass Spyglass', values: { rarity: 'epic', accentColor: '', extendRatio: 0.75, hasDeckStand: true, hasCompassSight: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Collapsed Pocket Glass', values: { rarity: 'rare', accentColor: '', extendRatio: 0.15, hasDeckStand: false, hasCompassSight: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Admiral Full Extension', values: { rarity: 'legendary', accentColor: '', extendRatio: 1.0, hasDeckStand: true, hasCompassSight: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Enchanted Night-Sight', values: { rarity: 'epic', accentColor: '#00E5FF', extendRatio: 0.80, hasDeckStand: true, hasCompassSight: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Deck-Ready Handheld', values: { rarity: 'legendary', accentColor: '#FF9E2C', extendRatio: 0.55, hasDeckStand: false, hasCompassSight: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['pirate_compass_astrolabe', 'pirate_flintlock_pistol', 'stylized_treasure_chest', 'pirate_cutlass_blade'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeFaceted, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extendRatio = clamp(options.extendRatio, 0.15, 1.0, 0.75);
    const hasDeckStand = options.hasDeckStand !== undefined ? Boolean(options.hasDeckStand) : true;
    const hasCompassSight = options.hasCompassSight !== undefined ? Boolean(options.hasCompassSight) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, extendRatio, hasDeckStand, hasCompassSight, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { brass: '#B89A68', bronze: '#4A433B', leather: '#4C3626', wood: '#6B4226', velvet: '#26466D', glow: '#38BDF8' },
        epic: { brass: '#D4A24C', bronze: '#563F2B', leather: '#5A3620', wood: '#6E3B23', velvet: '#8C2434', glow: '#00E5FF' },
        legendary: { brass: '#E8BC52', bronze: '#5C3A21', leather: '#3D2218', wood: '#542B1A', velvet: '#7A1C32', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        extendRatio,
        hasDeckStand,
        hasCompassSight,
        yAxis: (hasDeckStand ? 0.118 : 0.064) * S,
        mainLen: 0.22 * S,
        mainRearZ: -0.17 * S,
        mainFrontZ: 0.05 * S,
        rMain: 0.050 * S,
        rLeather: 0.0545 * S,
        rCollar: 0.0585 * S,
        rMid: 0.041 * S,
        rMidCollar: 0.0465 * S,
        midLen: 0.125 * S,
        midStroke: 0.090 * S,
        rFront: 0.033 * S,
        rBell: 0.060 * S,
        frontLen: 0.122 * S,
        bellLen: 0.088 * S,
        frontStroke: 0.090 * S,
        rEyeCup: 0.035 * S,
        rCompass: 0.025 * S,
        standW: 0.145 * S,
        standH: 0.030 * S,
        standD: 0.245 * S,
        standCenterZ: -0.060 * S
    });

    const matBrass = makeMat('mat_spyglass_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset || 'subtle', aoAxis: 'radial_z'
    });
    const matBronze = makeMat('mat_spyglass_bronze', 'secondary_trim', {
        color: pal.bronze, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        weathering: 'subtle', aoAxis: 'radial_z'
    });
    const matLeather = makeMat('mat_spyglass_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather',
        aoMode: 'warm', aoAxis: 'radial_z'
    });
    const matWood = makeMat('mat_stand_mahogany', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood',
        aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_spyglass_lens', 'glass_clear', {
        color: '#9EE2FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matOpticWell = makeMat('mat_optic_well', 'secondary_trim', {
        color: '#122230', roughness: 0.22, metalness: 0.28
    });
    const matSightGem = makeMat('mat_sight_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matReticleDecal = makeCanvasDecal('mat_reticle_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#0D2233';
        ctx.fillRect(0, 0, w, h);
        const grad = ctx.createRadialGradient(cx, cy, r * 0.06, cx, cy, r);
        grad.addColorStop(0, '#38BDF8');
        grad.addColorStop(0.55, '#134E6F');
        grad.addColorStop(1, '#081724');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6F9FF';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const r0 = i % 2 === 0 ? r * 0.18 : r * 0.48;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFE28A';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.14, metalness: 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matCompassDecal = makeCanvasDecal('mat_compass_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'maritime_compass', {
            bgColor: '#F5E9CE', primaryColor: '#2B1E14', accentColor: '#C93B4B', transparentBg: false
        });
    }, {
        size: 256, clipCircle: true, roughness: 0.34, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3A2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F6DC8C';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAPT. SPYGLASS', w * 0.5, h * 0.52, w - 44);
    }, { width: 256, height: 96, roughness: 0.32, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spyglass_brass) matByName.mat_spyglass_brass.color.set(p.brass);
        if (matByName.mat_spyglass_bronze) matByName.mat_spyglass_bronze.color.set(p.bronze);
        if (matByName.mat_spyglass_leather) matByName.mat_spyglass_leather.color.set(p.leather);
        if (matByName.mat_stand_mahogany) matByName.mat_stand_mahogany.color.set(p.wood);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        if (matByName.mat_sight_gem) {
            matByName.mat_sight_gem.color.set(g);
            setDayEmissive(matByName.mat_sight_gem, g, 0.30);
            setNightEmissive(matByName.mat_sight_gem, g, 1.50);
        }
        if (matByName.mat_reticle_decal) {
            setDayEmissive(matByName.mat_reticle_decal, g, 0.25);
            setNightEmissive(matByName.mat_reticle_decal, g, 1.40);
        }
        if (matByName.mat_compass_decal) {
            setDayEmissive(matByName.mat_compass_decal, g, 0.12);
            setNightEmissive(matByName.mat_compass_decal, g, 1.05);
        }
    });

    const bodyGroup = makeGroup('spyglass_main_body');
    bodyGroup.position.set(0, L.yAxis, 0);
    animGroup.add(bodyGroup);

    const mainCoreGeo = makeLatheProfile([
        [0, L.mainRearZ],
        [L.rMain * 0.96, L.mainRearZ],
        [L.rMain, L.mainRearZ + 0.014 * S],
        [L.rMain, L.mainFrontZ - 0.012 * S],
        [L.rMain * 0.96, L.mainFrontZ],
        [0, L.mainFrontZ]
    ], 20);
    const mainCore = markNamedPart(makeMesh('spyglass_main_barrel', mainCoreGeo, matBrass));
    mainCore.rotation.x = Math.PI * 0.5;
    bodyGroup.add(mainCore);
    mainCoreGeo.dispose();

    const leatherGeo = makeLatheProfile([
        [0, L.mainRearZ + 0.022 * S],
        [L.rLeather * 0.96, L.mainRearZ + 0.024 * S],
        [L.rLeather, L.mainRearZ + 0.036 * S],
        [L.rLeather * 1.015, (L.mainRearZ + L.mainFrontZ) * 0.5],
        [L.rLeather, L.mainFrontZ - 0.036 * S],
        [L.rLeather * 0.96, L.mainFrontZ - 0.024 * S],
        [0, L.mainFrontZ - 0.022 * S]
    ], 20);
    const leatherSleeve = markNamedPart(makeMesh('spyglass_leather_grip', leatherGeo, matLeather));
    leatherSleeve.rotation.x = Math.PI * 0.5;
    bodyGroup.add(leatherSleeve);
    leatherGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        L.rLeather + 0.002 * S,
        L.mainRearZ + 0.036 * S,
        L.mainFrontZ - 0.036 * S,
        { turns: 3.5, samples: 40, thickness: 0.005 * S, width: 0.014 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const wrapMesh = makeMesh('spyglass_leather_wrap', wrapGeo, matBronze);
    wrapMesh.rotation.x = Math.PI * 0.5;
    bodyGroup.add(wrapMesh);
    wrapGeo.dispose();

    const seamGeo = makeRoundedBox(0.011 * S, 0.007 * S, L.mainLen - 0.052 * S, 0.0025 * S, 1, 2.4);
    const seamMesh = makeMesh('spyglass_grip_seam', seamGeo, matBrass);
    seamMesh.position.set(0, -L.rLeather - 0.001 * S, (L.mainRearZ + L.mainFrontZ) * 0.5);
    bodyGroup.add(seamMesh);
    seamGeo.dispose();

    const makeCollar = (name, zStart, zEnd, rInner, rOuter, mat) => {
        const g = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, zStart],
            [rInner, zStart],
            [rOuter, zStart + 0.005 * S],
            [rOuter, zEnd - 0.005 * S],
            [rInner, zEnd],
            [0, zEnd]
        ], 20), 0.14);
        const m = makeMesh(name, g, mat);
        m.rotation.x = Math.PI * 0.5;
        g.dispose();
        return m;
    };

    bodyGroup.add(markNamedPart(makeCollar('spyglass_rear_collar', L.mainRearZ - 0.004 * S, L.mainRearZ + 0.026 * S, L.rMain * 0.92, L.rCollar, matBrass)));
    bodyGroup.add(markNamedPart(makeCollar('spyglass_front_collar', L.mainFrontZ - 0.026 * S, L.mainFrontZ + 0.006 * S, L.rMain * 0.92, L.rCollar, matBrass)));

    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const [tag, zPos] of [['rear', L.mainRearZ + 0.011 * S], ['front', L.mainFrontZ - 0.010 * S]]) {
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3 + Math.PI / 6;
            const riv = makeMesh(`spyglass_${tag}_rivet_${i + 1}`, rivetGeo, matBronze);
            riv.position.set(Math.cos(ang) * (L.rCollar - 0.001 * S), Math.sin(ang) * (L.rCollar - 0.001 * S), zPos);
            bodyGroup.add(riv);
        }
    }

    const eyeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.mainRearZ - 0.068 * S],
        [L.rEyeCup * 0.72, L.mainRearZ - 0.068 * S],
        [L.rEyeCup, L.mainRearZ - 0.056 * S],
        [L.rEyeCup * 0.84, L.mainRearZ - 0.036 * S],
        [L.rMain * 0.80, L.mainRearZ - 0.018 * S],
        [L.rMain * 0.90, L.mainRearZ + 0.002 * S],
        [0, L.mainRearZ + 0.002 * S]
    ], 18), 0.12);
    const eyeCup = markNamedPart(makeMesh('spyglass_eyepiece', eyeGeo, matBronze));
    eyeCup.rotation.x = Math.PI * 0.5;
    bodyGroup.add(eyeCup);
    eyeGeo.dispose();

    const eyeWellGeo = makeLatheProfile([
        [0, L.mainRearZ - 0.070 * S],
        [L.rEyeCup * 0.62, L.mainRearZ - 0.070 * S],
        [L.rEyeCup * 0.62, L.mainRearZ - 0.058 * S],
        [0, L.mainRearZ - 0.058 * S]
    ], 16);
    const eyeWell = makeMesh('spyglass_ocular_well', eyeWellGeo, matOpticWell);
    eyeWell.rotation.x = Math.PI * 0.5;
    bodyGroup.add(eyeWell);
    eyeWellGeo.dispose();

    const eyeLensGeo = makeLatheProfile([
        [0, L.mainRearZ - 0.074 * S],
        [L.rEyeCup * 0.56, L.mainRearZ - 0.067 * S],
        [L.rEyeCup * 0.56, L.mainRearZ - 0.061 * S],
        [0, L.mainRearZ - 0.061 * S]
    ], 14);
    const eyeLens = makeMesh('spyglass_ocular_lens', eyeLensGeo, matGlass, false);
    eyeLens.rotation.x = Math.PI * 0.5;
    bodyGroup.add(eyeLens);
    eyeLensGeo.dispose();

    const shutterTabGeo = makeRoundedBox(0.018 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    const shutterTab = makeMesh('spyglass_shutter_knob', shutterTabGeo, matBrass);
    shutterTab.position.set(L.rEyeCup * 0.92, 0.006 * S, L.mainRearZ - 0.048 * S);
    bodyGroup.add(shutterTab);
    shutterTabGeo.dispose();

    const lugPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        lugPts.push([
            -L.rCollar - 0.011 * S - Math.cos(a) * 0.012 * S,
            Math.sin(a) * 0.012 * S,
            L.mainRearZ + 0.010 * S
        ]);
    }
    const lugRingGeo = makeTaperedTube(lugPts, 0.0045 * S, 12, 6, { closed: true });
    bodyGroup.add(makeMesh('spyglass_lanyard_ring', lugRingGeo, matBrass));
    lugRingGeo.dispose();

    const lugMountGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4);
    const lugMount = makeMesh('spyglass_lanyard_lug', lugMountGeo, matBronze);
    lugMount.position.set(-L.rCollar - 0.002 * S, 0, L.mainRearZ + 0.010 * S);
    bodyGroup.add(lugMount);
    lugMountGeo.dispose();

    const midSlide = L.extendRatio * L.midStroke;
    const drawtubeMidPivot = mountPivotAtLocal('drawtube_mid_pivot', bodyGroup, [0, 0, L.mainFrontZ], {
        role: 'telescoping_stage_1',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.midStroke] },
        defaultOpenRatio: L.extendRatio
    });
    const drawtubeMidOffset = makeOffsetGroup(drawtubeMidPivot, 'drawtube_mid_offset', { rot: [0, 0, 0], pos: [0, 0, midSlide] });

    const midTubeGeo = makeLatheProfile([
        [0, -L.midLen + 0.020 * S],
        [L.rMid, -L.midLen + 0.020 * S],
        [L.rMid, 0.020 * S],
        [0, 0.020 * S]
    ], 18);
    const midTube = markNamedPart(makeMesh('spyglass_mid_drawtube', midTubeGeo, matBrass));
    midTube.rotation.x = Math.PI * 0.5;
    drawtubeMidOffset.add(midTube);
    midTubeGeo.dispose();

    drawtubeMidOffset.add(makeCollar('spyglass_mid_collar', -0.004 * S, 0.022 * S, L.rMid * 0.94, L.rMidCollar, matBronze));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const mRiv = makeMesh(`spyglass_mid_rivet_${i + 1}`, rivetGeo, matBrass);
        mRiv.position.set(Math.cos(ang) * (L.rMidCollar - 0.001 * S), Math.sin(ang) * (L.rMidCollar - 0.001 * S), 0.009 * S);
        drawtubeMidOffset.add(mRiv);
    }

    const frontSlide = L.extendRatio * L.frontStroke;
    const drawtubeFrontPivot = mountPivotAtLocal('drawtube_front_pivot', drawtubeMidOffset, [0, 0, 0.020 * S], {
        role: 'telescoping_stage_2',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.frontStroke] },
        defaultOpenRatio: L.extendRatio
    });
    const drawtubeFrontOffset = makeOffsetGroup(drawtubeFrontPivot, 'drawtube_front_offset', { rot: [0, 0, 0], pos: [0, 0, frontSlide] });

    const frontTubeGeo = makeLatheProfile([
        [0, -L.frontLen + 0.018 * S],
        [L.rFront, -L.frontLen + 0.018 * S],
        [L.rFront, 0.022 * S],
        [0, 0.022 * S]
    ], 18);
    const frontTube = markNamedPart(makeMesh('spyglass_front_drawtube', frontTubeGeo, matBrass));
    frontTube.rotation.x = Math.PI * 0.5;
    drawtubeFrontOffset.add(frontTube);
    frontTubeGeo.dispose();

    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.016 * S],
        [L.rFront * 0.96, 0.016 * S],
        [L.rFront * 1.18, 0.028 * S],
        [L.rBell * 0.86, 0.056 * S],
        [L.rBell, 0.082 * S],
        [L.rBell * 1.04, 0.098 * S],
        [L.rBell * 0.92, 0.104 * S],
        [L.rBell * 0.84, 0.088 * S],
        [L.rBell * 0.78, 0.068 * S],
        [0, 0.068 * S]
    ], 22), 0.15);
    const bellMesh = markNamedPart(makeMesh('spyglass_objective_bell', bellGeo, matBrass));
    bellMesh.rotation.x = Math.PI * 0.5;
    drawtubeFrontOffset.add(bellMesh);
    bellGeo.dispose();

    drawtubeFrontOffset.add(makeCollar('spyglass_bell_band', 0.052 * S, 0.068 * S, L.rBell * 0.76, L.rBell * 0.96, matBronze));
    drawtubeFrontOffset.add(makeCollar('spyglass_bell_lip_ring', 0.086 * S, 0.103 * S, L.rBell * 0.94, L.rBell * 1.07, matBronze));

    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const bRiv = makeMesh(`spyglass_bell_rivet_${i + 1}`, rivetGeo, matBrass);
        bRiv.position.set(Math.cos(ang) * (L.rBell * 1.05), Math.sin(ang) * (L.rBell * 1.05), 0.094 * S);
        drawtubeFrontOffset.add(bRiv);
    }

    const rReticle = L.rBell * 0.78;
    const reticleBackingGeo = makeLatheProfile([
        [0, 0.066 * S],
        [rReticle, 0.066 * S],
        [rReticle, 0.074 * S],
        [0, 0.074 * S]
    ], 20);
    const reticleBacking = markNamedPart(makeMesh('spyglass_reticle_backing', reticleBackingGeo, matOpticWell));
    reticleBacking.rotation.x = Math.PI * 0.5;
    drawtubeFrontOffset.add(reticleBacking);
    reticleBackingGeo.dispose();

    mountSurfaceDecal('spyglass_reticle_decal', reticleBacking, matReticleDecal, [rReticle * 1.76, rReticle * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004, parent: drawtubeFrontOffset
    });

    const objLensGeo = makeLatheProfile([
        [0, 0.079 * S],
        [rReticle * 0.98, 0.080 * S],
        [rReticle * 0.98, 0.086 * S],
        [rReticle * 0.62, 0.094 * S],
        [0, 0.097 * S]
    ], 20);
    const objLens = markNamedPart(makeMesh('spyglass_objective_lens', objLensGeo, matGlass, false));
    objLens.rotation.x = Math.PI * 0.5;
    drawtubeFrontOffset.add(objLens);
    objLensGeo.dispose();

    if (L.hasCompassSight) {
        const compassGroup = makeGroup('spyglass_compass_sight');
        compassGroup.position.set(0, L.rCollar + 0.002 * S, -0.048 * S);
        bodyGroup.add(compassGroup);

        const pedGeo = makeRoundedBox(0.032 * S, 0.018 * S, 0.040 * S, 0.005 * S, 1, 2.4);
        const pedMesh = makeMesh('compass_pedestal', pedGeo, matBronze);
        pedMesh.position.set(0, -0.004 * S, 0);
        compassGroup.add(pedMesh);
        pedGeo.dispose();

        const compBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.002 * S],
            [L.rCompass * 0.92, 0.002 * S],
            [L.rCompass * 1.06, 0.012 * S],
            [L.rCompass * 1.06, 0.022 * S],
            [L.rCompass * 0.94, 0.025 * S],
            [0, 0.025 * S]
        ], 18), 0.14);
        const compBody = markNamedPart(makeMesh('compass_housing', compBodyGeo, matBrass));
        compassGroup.add(compBody);
        compBodyGeo.dispose();

        mountSurfaceDecal('compass_dial_decal', compBody, matCompassDecal, [L.rCompass * 1.62, L.rCompass * 1.62], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0035, parent: compassGroup
        });

        const compDomeGeo = makeLatheProfile([
            [0, 0.026 * S],
            [L.rCompass * 0.86, 0.026 * S],
            [L.rCompass * 0.60, 0.034 * S],
            [0, 0.036 * S]
        ], 16);
        compassGroup.add(makeMesh('compass_glass_dome', compDomeGeo, matGlass, false));
        compDomeGeo.dispose();

        const sightGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0));
        const sightGem = markNamedPart(makeMesh('compass_sight_gem', sightGemGeo, matSightGem, false));
        sightGem.position.set(0, 0.014 * S, L.rCompass + 0.004 * S);
        compassGroup.add(sightGem);
        sightGemGeo.dispose();

        const peepPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            peepPts.push([Math.cos(a) * 0.012 * S, L.rCollar + 0.016 * S + Math.sin(a) * 0.012 * S, L.mainFrontZ - 0.010 * S]);
        }
        const peepGeo = makeTaperedTube(peepPts, 0.0035 * S, 12, 6, { closed: true });
        bodyGroup.add(makeMesh('spyglass_peep_sight', peepGeo, matBrass));
        peepGeo.dispose();

        const peepStemGeo = makeRoundedBox(0.008 * S, 0.012 * S, 0.010 * S, 0.002 * S, 1, 2.3);
        const peepStem = makeMesh('spyglass_peep_stem', peepStemGeo, matBronze);
        peepStem.position.set(0, L.rCollar + 0.002 * S, L.mainFrontZ - 0.010 * S);
        bodyGroup.add(peepStem);
        peepStemGeo.dispose();

        const lensCapPivot = mountPivotAtLocal('lens_cap_pivot', drawtubeFrontOffset, [0, L.rBell * 1.04, 0.100 * S], {
            role: 'hinged_lens_cap',
            kind: 'rigid_pivot',
            axes: ['x'],
            limitsDeg: { x: [0, 140] }
        });
        const lensCapOffset = makeOffsetGroup(lensCapPivot, 'lens_cap_offset', { rot: [2.15, 0, 0], pos: [0, 0, 0] });

        const knuckleGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
        lensCapOffset.add(makeMesh('lens_cap_hinge', knuckleGeo, matBronze));
        knuckleGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBell * 0.96, 0],
            [L.rBell * 1.02, 0.008 * S],
            [L.rBell * 0.88, 0.016 * S],
            [0, 0.018 * S]
        ], 20), 0.14);
        const capMesh = markNamedPart(makeMesh('spyglass_lens_cap', capGeo, matBrass));
        capMesh.rotation.x = Math.PI * 0.5;
        capMesh.position.set(0, -L.rBell * 1.04, 0.002 * S);
        lensCapOffset.add(capMesh);
        capGeo.dispose();

        const capBossGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        const capBoss = makeMesh('lens_cap_finial', capBossGeo, matBronze);
        capBoss.position.set(0, -L.rBell * 1.04, 0.020 * S);
        capBoss.scale.set(1.0, 1.0, 0.55);
        lensCapOffset.add(capBoss);
        capBossGeo.dispose();
    }

    if (L.hasDeckStand) {
        const standGroup = makeGroup('spyglass_deck_stand');
        animGroup.add(standGroup);

        const plinthGeo = makeRoundedBox(L.standW, L.standH, L.standD, 0.008 * S, 2, 2.35, 0.92);
        const plinth = markNamedPart(makeMesh('stand_base_plinth', plinthGeo, matWood));
        plinth.position.set(0, L.standH * 0.5 + 0.006 * S, L.standCenterZ);
        standGroup.add(plinth);
        plinthGeo.dispose();

        mountSurfaceDecal('stand_plaque_decal', plinth, matPlaqueDecal, [L.standW * 0.64, L.standH * 0.62], {
            face: '+z', shape: 'rect', surfaceOffset: 0.004, parent: standGroup
        });

        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.014 * S, 0],
            [0.016 * S, 0.007 * S],
            [0.011 * S, 0.014 * S],
            [0, 0.014 * S]
        ], 10), 0.12);
        for (const [fi, sx, sz] of [
            [1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]
        ]) {
            const foot = makeMesh(`stand_brass_foot_${fi}`, footGeo, matBrass);
            foot.position.set(sx * (L.standW * 0.42), 0, L.standCenterZ + sz * (L.standD * 0.42));
            standGroup.add(foot);
        }
        footGeo.dispose();

        const yokeH = L.yAxis - L.standH;
        const rNotch = L.rLeather + 0.004 * S;
        const yokePts = [
            [-0.062 * S, 0],
            [0.062 * S, 0],
            [0.056 * S, yokeH + 0.010 * S],
            [rNotch + 0.010 * S, yokeH + 0.010 * S],
            [rNotch * 0.88, yokeH - rNotch * 0.46],
            [rNotch * 0.46, yokeH - rNotch * 0.88],
            [0, yokeH - rNotch],
            [-rNotch * 0.46, yokeH - rNotch * 0.88],
            [-rNotch * 0.88, yokeH - rNotch * 0.46],
            [-(rNotch + 0.010 * S), yokeH + 0.010 * S],
            [-0.056 * S, yokeH + 0.010 * S]
        ];
        const yokeGeo = makeBeveledExtrude(yokePts, 0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S });
        const linerPts = [];
        for (let k = 0; k <= 8; k++) {
            const a = Math.PI + (k / 8) * Math.PI;
            linerPts.push([Math.cos(a) * rNotch, L.yAxis + Math.sin(a) * rNotch, 0]);
        }
        const linerGeo = makeTaperedTube(linerPts, 0.0045 * S, 10, 6, { profile: 'strap', aspect: 2.2 });

        for (const [yi, zYoke] of [['rear', L.mainRearZ + 0.044 * S], ['front', L.mainFrontZ - 0.044 * S]]) {
            const yoke = markNamedPart(makeMesh(`stand_yoke_${yi}`, yokeGeo, matWood));
            yoke.position.set(0, L.standH - 0.004 * S, zYoke);
            standGroup.add(yoke);

            const liner = makeMesh(`stand_velvet_pad_${yi}`, linerGeo, matVelvet);
            liner.position.set(0, 0, zYoke);
            standGroup.add(liner);
        }
        yokeGeo.dispose();
        linerGeo.dispose();
    }

    rivetGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.yAxis, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', bodyGroup, [0, 0, (L.mainRearZ + L.mainFrontZ) * 0.5], [0, 0, 0], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_spyglass_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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