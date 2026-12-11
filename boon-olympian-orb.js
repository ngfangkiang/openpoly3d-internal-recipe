// Asset: boon_olympian_orb | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Grounded Marble Plinth + Orbiting Astrolabe Rings

export const meta = {
    id: 'boon_olympian_orb',
    name: 'Boon Olympian Orb',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_relic', 'divine_boon'],
    sceneTags: ['boon', 'olympian', 'orb', 'relic', 'powerup', 'pickup', 'greco_roman', 'divine', 'vinyl_chibi'],
    region: ['greco_roman'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        deityAspect: { type: 'select', group: 'style', default: 'zeus_gold', options: ['zeus_gold', 'poseidon_teal', 'ares_crimson', 'athena_ivory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        orbRadiusRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        ringCount: { type: 'select', group: 'structure', default: '2', options: ['0', '1', '2'] },
        hasLaurelCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olympian Thunderbolt Boon',
            values: { deityAspect: 'zeus_gold', accentColor: '', orbRadiusRatio: 1.0, ringCount: '2', hasLaurelCrown: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Humble Shrine Orb',
            values: { deityAspect: 'athena_ivory', accentColor: '', orbRadiusRatio: 0.85, ringCount: '0', hasLaurelCrown: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sovereign Panhellenic Relic',
            values: { deityAspect: 'zeus_gold', accentColor: '', orbRadiusRatio: 1.15, ringCount: '2', hasLaurelCrown: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Nocturne Boon',
            values: { deityAspect: 'poseidon_teal', accentColor: '#00E5FF', orbRadiusRatio: 1.05, ringCount: '2', hasLaurelCrown: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Warlord Crimson Sphere',
            values: { deityAspect: 'ares_crimson', accentColor: '', orbRadiusRatio: 1.10, ringCount: '1', hasLaurelCrown: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['olympian_marble_pedestal', 'golden_laurel_crown', 'zeus_thunderbolt_spear', 'arcane_blessing_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
        makeFaceted, bakeConvexEdgeHighlight, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const deityAspect = pick(options.deityAspect, ['zeus_gold', 'poseidon_teal', 'ares_crimson', 'athena_ivory'], 'zeus_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const orbRadiusRatio = clamp(options.orbRadiusRatio, 0.85, 1.18, 1.0);
    const ringCountStr = pick(String(options.ringCount !== undefined ? options.ringCount : '2'), ['0', '1', '2'], '2');
    const ringCount = Number(ringCountStr);
    const hasLaurelCrown = options.hasLaurelCrown !== undefined ? Boolean(options.hasLaurelCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({
        deityAspect, accentColor, orbRadiusRatio,
        ringCount: ringCountStr, hasLaurelCrown, nightMode, scale: S
    });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'legendary'
    });

    const ASPECTS = {
        zeus_gold: { marble: '#F2ECE1', bronze: '#5A4735', gold: '#DFB14B', core: '#FFB830', gem: '#00E5FF', glass: '#E6F7FF' },
        poseidon_teal: { marble: '#E6F0F2', bronze: '#35505C', gold: '#C9A85B', core: '#00D8FF', gem: '#4FFFB0', glass: '#D2F8FF' },
        ares_crimson: { marble: '#D9D2CE', bronze: '#3E3336', gold: '#D49A4A', core: '#FF3B5C', gem: '#FF9E2C', glass: '#FFE3E8' },
        athena_ivory: { marble: '#F7F3EA', bronze: '#4A4E5C', gold: '#E2BE68', core: '#8FE8FF', gem: '#FFE27A', glass: '#EEF9FF' }
    };
    const pal = ASPECTS[deityAspect] || ASPECTS.zeus_gold;
    const coreHex = resolveHex(accentColor, pal.core);
    const gemHex = resolveHex(accentColor, pal.gem);

    const rOrb = 0.125 * orbRadiusRatio * S;
    const plinthH = 0.115 * S;
    const cradleH = 0.055 * S;
    const orbCenterY = plinthH + cradleH + rOrb * 0.84;
    const rRing1Inner = rOrb + 0.036 * S;
    const rRing1Outer = rRing1Inner + 0.016 * S;
    const rRing2Inner = rRing1Outer + 0.022 * S;
    const rRing2Outer = rRing2Inner + 0.014 * S;

    const L = strictLayout({
        S,
        rOrb,
        plinthH,
        rPlinthBot: 0.138 * S,
        rPlinthTop: 0.102 * S,
        cradleH,
        rCradle: rOrb * 0.72,
        orbCenterY,
        rCore: rOrb * 0.50,
        rMedallion: 0.032 * S,
        rRing1Inner,
        rRing1Outer,
        rRing2Inner,
        rRing2Outer,
        ringCount,
        hasLaurelCrown
    });

    const matMarble = makeMat('mat_marble_plinth', 'stone_mineral', {
        color: pal.marble, roughness: 0.86, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBronze = makeMat('mat_dark_bronze', 'secondary_trim', {
        color: pal.bronze, roughness: 0.56, metalness: 0.42, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matGold = makeMat('mat_olympian_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
    });
    const matRing = makeMat('mat_orbit_ring', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_orb_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_divine_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matGem = makeMat('mat_accent_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerMaterialEffect(matCore, {
        pulseHz: roleProfile.materialEffects.pulseHz || 0.85,
        pulseAmpRange: [0.35, 1.35]
    });

    const matMedallionDecal = makeCanvasDecal('mat_boon_medallion', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#3E3024';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E6BD5A';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFF2C2';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFD45E';
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.04, cy - h * 0.25);
        ctx.lineTo(cx - w * 0.12, cy + h * 0.02);
        ctx.lineTo(cx + w * 0.01, cy + h * 0.02);
        ctx.lineTo(cx - w * 0.05, cy + h * 0.26);
        ctx.lineTo(cx + w * 0.14, cy - h * 0.03);
        ctx.lineTo(cx + w * 0.01, cy - h * 0.03);
        ctx.closePath();
        ctx.fill();

        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.fillStyle = '#E6BD5A';
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * rad * 0.80, cy + Math.sin(a) * rad * 0.80, w * 0.022, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.44 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = ASPECTS[applied.deityAspect] || ASPECTS.zeus_gold;
        const cHex = rHex(applied.accentColor, p.core);
        const gHex = rHex(applied.accentColor, p.gem);
        if (matByName.mat_marble_plinth) matByName.mat_marble_plinth.color.set(p.marble);
        if (matByName.mat_dark_bronze) matByName.mat_dark_bronze.color.set(p.bronze);
        if (matByName.mat_olympian_gold) matByName.mat_olympian_gold.color.set(p.gold);
        if (matByName.mat_orbit_ring) matByName.mat_orbit_ring.color.set(p.gold);
        if (matByName.mat_orb_glass) matByName.mat_orb_glass.color.set(p.glass);
        if (matByName.mat_divine_core) {
            matByName.mat_divine_core.color.set(cHex);
            setDayEmissive(matByName.mat_divine_core, cHex, 0.42);
            setNightEmissive(matByName.mat_divine_core, cHex, 1.45);
        }
        if (matByName.mat_accent_gem) {
            matByName.mat_accent_gem.color.set(gHex);
            setDayEmissive(matByName.mat_accent_gem, gHex, 0.30);
            setNightEmissive(matByName.mat_accent_gem, gHex, 1.25);
        }
    });

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, 0.026 * S],
        [L.rPlinthBot * 0.88, 0.036 * S],
        [L.rPlinthTop * 1.06, 0.044 * S],
        [L.rPlinthTop * 0.96, L.plinthH * 0.78],
        [L.rPlinthTop * 1.10, L.plinthH * 0.86],
        [L.rPlinthTop * 1.10, L.plinthH],
        [0, L.plinthH]
    ], 16));
    const plinthMesh = markNamedPart(makeMesh('boon_plinth_base', plinthGeo, matMarble));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.008 * S],
        [L.rPlinthTop * 1.14, L.plinthH - 0.008 * S],
        [L.rPlinthTop * 1.18, L.plinthH + 0.010 * S],
        [L.rPlinthTop * 0.92, L.plinthH + 0.024 * S],
        [0, L.plinthH + 0.024 * S]
    ], 16));
    animGroup.add(makeMesh('boon_plinth_collar', plinthCollarGeo, matBronze));
    plinthCollarGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.030 * S, 0.042 * S, 0.008 * S, 2, 2.3, 0.82));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`boon_claw_foot_${i + 1}`, footGeo, matGold);
        foot.position.set(Math.cos(ang) * (L.rPlinthBot - 0.006 * S), 0.015 * S, Math.sin(ang) * (L.rPlinthBot - 0.006 * S));
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const discPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        discPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(discPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    const medZ = L.rPlinthTop * 0.98;
    const medY = L.plinthH * 0.54;

    const medFront = makeMesh('boon_medallion_front', medGeo, matGold);
    medFront.position.set(0, medY, medZ);
    animGroup.add(medFront);
    mountSurfaceDecal('boon_emblem_front', medFront, matMedallionDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const medBack = makeMesh('boon_medallion_back', medGeo, matGold);
    medBack.position.set(0, medY, -medZ);
    animGroup.add(medBack);
    mountSurfaceDecal('boon_emblem_back', medBack, matMedallionDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });
    medGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH + 0.014 * S],
        [L.rPlinthTop * 0.62, L.plinthH + 0.014 * S],
        [L.rPlinthTop * 0.52, L.plinthH + 0.036 * S],
        [L.rCradle * 0.88, L.plinthH + L.cradleH + 0.012 * S],
        [L.rCradle * 1.06, L.plinthH + L.cradleH + 0.032 * S],
        [L.rCradle * 0.90, L.plinthH + L.cradleH + 0.038 * S],
        [0, L.plinthH + L.cradleH + 0.014 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('boon_cradle_cup', cradleGeo, matGold)));
    cradleGeo.dispose();

    const cradleRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCradle * 0.96, L.plinthH + L.cradleH + 0.022 * S],
        [L.rCradle * 1.14, L.plinthH + L.cradleH + 0.026 * S],
        [L.rCradle * 1.14, L.plinthH + L.cradleH + 0.040 * S],
        [L.rCradle * 0.96, L.plinthH + L.cradleH + 0.040 * S],
        [L.rCradle * 0.96, L.plinthH + L.cradleH + 0.022 * S]
    ], 18));
    animGroup.add(makeMesh('boon_cradle_rim', cradleRimGeo, matBronze));
    cradleRimGeo.dispose();

    const orbGlassGeo = new THREE.SphereGeometry(L.rOrb, 22, 16);
    const orbGlassMesh = markNamedPart(makeMesh('boon_orb_glass', orbGlassGeo, matGlass, false));
    orbGlassMesh.position.set(0, L.orbCenterY, 0);
    animGroup.add(orbGlassMesh);
    orbGlassGeo.dispose();

    const bandHalfH = 0.013 * S;
    const rBandIn = L.rOrb + 0.004 * S;
    const rBandOut = L.rOrb + 0.016 * S;
    const eqBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rBandIn, L.orbCenterY - bandHalfH],
        [rBandOut, L.orbCenterY - bandHalfH * 0.85],
        [rBandOut, L.orbCenterY + bandHalfH * 0.85],
        [rBandIn, L.orbCenterY + bandHalfH],
        [rBandIn, L.orbCenterY - bandHalfH]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('boon_equator_band', eqBandGeo, matGold)));
    eqBandGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.3));
    const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const c = Math.cos(ang), s = Math.sin(ang);
        const clasp = makeMesh(`boon_clasp_${i + 1}`, claspGeo, matBronze);
        clasp.position.set(c * (L.rOrb + 0.013 * S), L.orbCenterY, s * (L.rOrb + 0.013 * S));
        clasp.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(clasp);

        const gem = makeMesh(`boon_clasp_gem_${i + 1}`, claspGemGeo, matGem, false);
        gem.position.set(c * (L.rOrb + 0.022 * S), L.orbCenterY, s * (L.rOrb + 0.022 * S));
        gem.scale.set(0.85, 1.2, 0.85);
        animGroup.add(gem);
    }
    claspGeo.dispose();
    claspGemGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const ribPts = [];
        for (let k = 0; k <= 8; k++) {
            const phi = -Math.PI * 0.38 + (k / 8) * Math.PI * 0.78;
            const rArc = L.rOrb + 0.009 * S;
            ribPts.push([c * Math.cos(phi) * rArc, L.orbCenterY + Math.sin(phi) * rArc, s * Math.cos(phi) * rArc]);
        }
        const ribGeo = makeTaperedTube(ribPts, 0.0065 * S, 12, 6, { profile: 'strap' });
        animGroup.add(makeMesh(`boon_meridian_rib_${i + 1}`, ribGeo, matGold));
        ribGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.orbCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
    });

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    const coreMesh = markNamedPart(makeMesh('boon_divine_core', coreGeo, matCore, false));
    coreMesh.scale.set(0.84, 1.16, 0.84);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const boltPts = [
        [0.012 * S, 0.068 * S], [-0.030 * S, 0.006 * S], [-0.002 * S, 0.006 * S],
        [-0.016 * S, -0.068 * S], [0.032 * S, -0.006 * S], [0.004 * S, -0.006 * S]
    ];
    const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boltPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    const boltMesh = markNamedPart(makeMesh('boon_core_bolt', boltGeo, matGold, false));
    boltMesh.position.set(0, 0, L.rCore * 0.72);
    corePivot.add(boltMesh);
    boltGeo.dispose();

    const coreHaloGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCore * 1.12, -0.005 * S], [L.rCore * 1.24, -0.005 * S],
        [L.rCore * 1.24, 0.005 * S], [L.rCore * 1.12, 0.005 * S], [L.rCore * 1.12, -0.005 * S]
    ], 18));
    const coreHalo = makeMesh('boon_core_halo', coreHaloGeo, matGold, false);
    coreHalo.rotation.z = 0.35;
    corePivot.add(coreHalo);
    coreHaloGeo.dispose();

    if (hasLaurelCrown) {
        const crownBaseY = L.orbCenterY + L.rOrb - 0.008 * S;
        const crownBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, crownBaseY],
            [0.044 * S, crownBaseY],
            [0.052 * S, crownBaseY + 0.018 * S],
            [0.034 * S, crownBaseY + 0.032 * S],
            [0.018 * S, crownBaseY + 0.052 * S],
            [0, crownBaseY + 0.058 * S]
        ], 14));
        animGroup.add(markNamedPart(makeMesh('boon_crown_finial', crownBaseGeo, matGold)));
        crownBaseGeo.dispose();

        const apexGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
        const apexGem = makeMesh('boon_apex_gem', apexGemGeo, matGem, false);
        apexGem.position.set(0, crownBaseY + 0.068 * S, 0);
        apexGem.scale.set(0.80, 1.35, 0.80);
        animGroup.add(apexGem);
        apexGemGeo.dispose();

        const leafPts = [
            [0, 0], [0.013 * S, 0.014 * S], [0.009 * S, 0.036 * S],
            [0, 0.048 * S], [-0.009 * S, 0.036 * S], [-0.013 * S, 0.014 * S]
        ];
        const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, 0.005 * S, 0.0018 * S, { axis: 'z', bevelSegments: 1 }));
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const stemPts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const phi = -0.78 + t * 1.15;
                const rWrap = L.rOrb + 0.018 * S;
                stemPts.push([sgn * Math.cos(phi) * rWrap, L.orbCenterY + Math.sin(phi) * rWrap, Math.sin(t * Math.PI) * 0.022 * S]);
            }
            const stemGeo = makeTaperedTube(stemPts, [0.006 * S, 0.005 * S, 0.003 * S], 10, 6);
            animGroup.add(makeMesh(`boon_laurel_stem_${sideTag}`, stemGeo, matGold));
            stemGeo.dispose();

            for (let j = 0; j < 3; j++) {
                const t = 0.25 + j * 0.28;
                const phi = -0.78 + t * 1.15;
                const rWrap = L.rOrb + 0.022 * S;
                const leaf = makeMesh(`boon_laurel_leaf_${sideTag}_${j + 1}`, leafGeo, matGold);
                leaf.position.set(sgn * Math.cos(phi) * rWrap, L.orbCenterY + Math.sin(phi) * rWrap, Math.sin(t * Math.PI) * 0.024 * S);
                leaf.rotation.set(0.18, sgn * 0.45, -sgn * (0.42 - j * 0.14));
                animGroup.add(leaf);
            }
        }
        leafGeo.dispose();
    }

    if (ringCount >= 1) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 22, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.36, 0, 0.22] });
        const r1HalfH = 0.0075 * S;
        const ring1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing1Inner, -r1HalfH], [L.rRing1Outer, -r1HalfH],
            [L.rRing1Outer, r1HalfH], [L.rRing1Inner, r1HalfH], [L.rRing1Inner, -r1HalfH]
        ], 26));
        const ring1Mesh = markNamedPart(makeMesh('boon_astrolabe_ring_1', ring1Geo, matRing));
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const star = makeMesh(`boon_ring1_star_${i + 1}`, starGeo, matGem, false);
            star.position.set(Math.cos(a) * L.rRing1Outer, 0, Math.sin(a) * L.rRing1Outer);
            star.userData.allowFloat = true;
            ring1Offset.add(star);
        }
        starGeo.dispose();
    }

    if (ringCount >= 2) {
        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.orbCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -14, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.48, 0, -0.34] });
        const r2HalfH = 0.0065 * S;
        const ring2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRing2Inner, -r2HalfH], [L.rRing2Outer, -r2HalfH],
            [L.rRing2Outer, r2HalfH], [L.rRing2Inner, r2HalfH], [L.rRing2Inner, -r2HalfH]
        ], 28));
        const ring2Mesh = markNamedPart(makeMesh('boon_astrolabe_ring_2', ring2Geo, matRing));
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const node = makeMesh(`boon_ring2_node_${i + 1}`, nodeGeo, matBronze);
            node.position.set(Math.cos(a) * ((L.rRing2Inner + L.rRing2Outer) * 0.5), 0, Math.sin(a) * ((L.rRing2Inner + L.rRing2Outer) * 0.5));
            node.userData.allowFloat = true;
            ring2Offset.add(node);
        }
        nodeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.orbCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_status', animGroup, [0, L.orbCenterY + L.rOrb + (hasLaurelCrown ? 0.095 : 0.04) * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_boon_orb_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(plinthMesh, { name: 'col_boon_plinth', type: 'box', parentNode: animGroup, layer: 'pickup' });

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