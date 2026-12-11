// Asset: sea_scorpion_gunboat | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'sea_scorpion_gunboat',
    name: 'Sea Scorpion Gunboat',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_aim', 'naval_gunboat'],
    sceneTags: ['vehicle', 'boat', 'gunboat', 'naval', 'military', 'scorpion', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_slate', options: ['naval_slate', 'coastal_sand', 'abyssal_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hullLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.4, step: 0.2 },
        hasScorpionTailCannon: { type: 'boolean', group: 'structure', default: true },
        turretElevation: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Fleet Gunboat',
            values: { colorway: 'naval_slate', accentColor: '', hullLength: 6.4, hasScorpionTailCannon: true, turretElevation: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Fast Patrol Skiff',
            values: { colorway: 'coastal_sand', accentColor: '', hullLength: 5.6, hasScorpionTailCannon: false, turretElevation: 0.0, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Assault Corvette',
            values: { colorway: 'naval_slate', accentColor: '#FF9E2C', hullLength: 7.4, hasScorpionTailCannon: true, turretElevation: 0.8, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Raider',
            values: { colorway: 'abyssal_stealth', accentColor: '#00E5FF', hullLength: 6.6, hasScorpionTailCannon: true, turretElevation: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Coastal Recon Cutter',
            values: { colorway: 'coastal_sand', accentColor: '#FF3B6B', hullLength: 6.2, hasScorpionTailCannon: false, turretElevation: 0.6, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['harbor_patrol_hovercraft', 'coastal_radar_beacon', 'naval_deck_officer', 'amphibious_assault_mech'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeLoftSurface, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        buildElevatedTurret, buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_slate', 'coastal_sand', 'abyssal_stealth'], 'naval_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hullLength = clamp(options.hullLength, 5.6, 7.4, 6.4);
    const hasScorpionTailCannon = options.hasScorpionTailCannon !== undefined ? Boolean(options.hasScorpionTailCannon) : true;
    const turretElevation = clamp(options.turretElevation, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hullLength, hasScorpionTailCannon, turretElevation, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        naval_slate: {
            hull: '#5A6778', lowerHull: '#38414D', deck: '#323842', armor: '#758496',
            steel: '#9AA7B5', brass: '#D4A24C', lifeRing: '#E85D2C', accent: '#00E5FF'
        },
        coastal_sand: {
            hull: '#B8A27E', lowerHull: '#5A4A38', deck: '#47423B', armor: '#CFC0A2',
            steel: '#8E98A2', brass: '#D4A24C', lifeRing: '#D94336', accent: '#FF9E2C'
        },
        abyssal_stealth: {
            hull: '#2E3540', lowerHull: '#1D222A', deck: '#232830', armor: '#434C5A',
            steel: '#7E8A98', brass: '#C89844', lifeRing: '#E85D2C', accent: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_slate;
    const glowHex = resolveHex(accentColor, pal.accent);

    const hullLen = hullLength * S;
    const halfL = hullLen * 0.5;
    const beamW = 2.32 * S;
    const halfW = beamW * 0.5;
    const deckY = 1.04 * S;
    const chineY = 0.54 * S;
    const bridgeW = 1.46 * S;
    const bridgeD = 1.62 * S;
    const bridgeCenterZ = -0.06 * halfL;
    const bridgeBeltY = deckY + 0.48 * S;
    const bridgeRoofY = bridgeBeltY + 0.68 * S;

    const L = strictLayout({
        S, hullLen, halfL, beamW, halfW, deckY, chineY,
        bridgeW, bridgeD, bridgeCenterZ, bridgeBeltY, bridgeRoofY,
        bridgeFrontZ: bridgeCenterZ + bridgeD * 0.5,
        bridgeRearZ: bridgeCenterZ - bridgeD * 0.5,
        turretZ: 0.46 * halfL,
        stingerZ: -0.56 * halfL,
        rProp: 0.21 * S,
        propOffsetX: 0.46 * S,
        propY: 0.29 * S,
        propZ: -halfL - 0.12 * S,
        rudderZ: -halfL - 0.30 * S,
        hasScorpionTailCannon
    });

    const makeHullSection = (hb, dh, ch, kh, fkw) => [
        [-fkw, kh], [fkw, kh],
        [hb * 0.88, ch], [hb, dh * 0.94], [hb * 0.92, dh],
        [-hb * 0.92, dh], [-hb, dh * 0.94], [-hb * 0.88, ch]
    ];

    const matHull = makeMat('mat_gunboat_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.18,
        hdrClearcoat: 0.32, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matLowerHull = makeMat('mat_gunboat_lower', 'secondary_trim', {
        color: pal.lowerHull, roughness: 0.58, metalness: 0.12, microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_gunboat_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.38, metalness: 0.24,
        hdrClearcoat: 0.40, microKind: 'panel_lines'
    });
    const matDeck = makeMat('mat_gunboat_deck', 'secondary_trim', {
        color: pal.deck, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_gunboat_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkIron = makeMat('mat_gunboat_iron', 'metal_hardware', {
        color: '#2B313A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_gunboat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLifeRing = makeMat('mat_gunboat_lifering', 'cloth_accent', {
        color: pal.lifeRing, roughness: 0.52, metalness: 0.04
    });
    const matGlass = makeMat('mat_gunboat_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false
    });
    const matCoreGlow = makeMat('mat_gunboat_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matNavPort = makeMat('mat_nav_port', 'emissive_core', {
        color: '#FF2A3C', roughness: 0.14, metalness: 0.05,
        emissive: '#FF2A3C', emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: '#FF2A3C', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FF2A3C', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matNavStbd = makeMat('mat_nav_stbd', 'emissive_core', {
        color: '#22E584', roughness: 0.14, metalness: 0.05,
        emissive: '#22E584', emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: '#22E584', dayEmissiveIntensity: 0.28,
        nightEmissive: '#22E584', nightEmissiveIntensity: 1.4, nightUseAccent: false
    });
    const matSearchlight = makeMat('mat_searchlight', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.05,
        emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.6 : 0.22,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.22,
        nightEmissive: '#FFF6E5', nightEmissiveIntensity: 1.6, nightUseAccent: false
    });

    const matHullDecal = makeCanvasDecal('mat_hull_livery_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = '900 132px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SC-09', 36, h * 0.44, w * 0.56);
        ctx.fillStyle = glowHex;
        ctx.fillRect(36, h * 0.72, w * 0.52, 16);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.78, h * 0.50, 74, -Math.PI * 0.75, Math.PI * 0.75);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.78, h * 0.20);
        ctx.lineTo(w * 0.87, h * 0.42);
        ctx.lineTo(w * 0.78, h * 0.54);
        ctx.lineTo(w * 0.69, h * 0.42);
        ctx.closePath();
        ctx.fill();
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.10 });

    const matRoofDecal = makeCanvasDecal('mat_roof_stencil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 14;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = '900 180px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('09', w * 0.5, h * 0.48, w * 0.74);
        ctx.fillStyle = glowHex;
        ctx.fillRect(w * 0.22, h * 0.76, w * 0.56, 18);
    }, { width: 512, height: 512, roughness: 0.48, metalness: 0.08 });

    const matSonarMfd = makeCanvasDecal('mat_sonar_mfd', (ctx, w, h) => {
        ctx.fillStyle = '#091822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#185A6E';
        ctx.lineWidth = 4;
        const cx = w * 0.34;
        const cy = h * 0.52;
        for (const r of [40, 78, 114]) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + 84, cy - 72);
        ctx.stroke();
        ctx.fillStyle = '#FF3B6B';
        ctx.beginPath();
        ctx.arc(cx + 56, cy - 42, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#9FE8FF';
        ctx.font = '700 32px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('SONAR ACTIVE', w * 0.60, h * 0.28, w * 0.36);
        ctx.fillText('HDG 042 DEG', w * 0.60, h * 0.50, w * 0.36);
        ctx.fillStyle = glowHex;
        ctx.fillText('SYS NOMINAL', w * 0.60, h * 0.72, w * 0.36);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.14, metalness: 0.05,
        dayEmissive: '#22AACC', dayEmissiveIntensity: 0.35,
        nightEmissive: '#22CCEE', nightEmissiveIntensity: 1.1
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_slate;
        const gx = rHex(applied.accentColor, p.accent);
        if (matByName.mat_gunboat_hull) matByName.mat_gunboat_hull.color.set(p.hull);
        if (matByName.mat_gunboat_lower) matByName.mat_gunboat_lower.color.set(p.lowerHull);
        if (matByName.mat_gunboat_armor) matByName.mat_gunboat_armor.color.set(p.armor);
        if (matByName.mat_gunboat_deck) matByName.mat_gunboat_deck.color.set(p.deck);
        if (matByName.mat_gunboat_steel) matByName.mat_gunboat_steel.color.set(p.steel);
        if (matByName.mat_gunboat_brass) matByName.mat_gunboat_brass.color.set(p.brass);
        if (matByName.mat_gunboat_lifering) matByName.mat_gunboat_lifering.color.set(p.lifeRing);
        if (matByName.mat_gunboat_core_glow) {
            matByName.mat_gunboat_core_glow.color.set(gx);
            setDayEmissive(matByName.mat_gunboat_core_glow, gx, 0.35);
            setNightEmissive(matByName.mat_gunboat_core_glow, gx, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // ---- 1. Primary Deep-V Armored Stealth Hull ----
    const hullPath = [
        [0, 0, -L.halfL],
        [0, 0, -L.halfL * 0.56],
        [0, 0, 0.08 * L.halfL],
        [0, 0, 0.56 * L.halfL],
        [0, 0, 0.88 * L.halfL],
        [0, 0, L.halfL]
    ];
    const hullStations = [
        { t: 0.00, profile: makeHullSection(L.halfW * 0.84, L.deckY * 0.92, L.chineY * 1.06, 0.16 * S, 0.24 * S) },
        { t: 0.22, profile: makeHullSection(L.halfW * 0.98, L.deckY, L.chineY, 0.04 * S, 0.26 * S) },
        { t: 0.54, profile: makeHullSection(L.halfW, L.deckY, L.chineY * 0.96, 0.0, 0.24 * S) },
        { t: 0.78, profile: makeHullSection(L.halfW * 0.76, L.deckY * 1.08, L.chineY * 1.08, 0.08 * S, 0.14 * S) },
        { t: 0.94, profile: makeHullSection(L.halfW * 0.30, L.deckY * 1.18, L.chineY * 1.32, 0.34 * S, 0.06 * S) },
        { t: 1.00, profile: makeHullSection(0.07 * S, L.deckY * 1.22, L.deckY * 0.94, 0.58 * S, 0.03 * S) }
    ];
    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: 18, radialSeg: 8, closed: false, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
    });
    const hullMesh = markNamedPart(makeMesh('gunboat_main_hull', hullGeo, matHull));
    chassisPivot.add(hullMesh);
    hullGeo.dispose();

    const keelSkeg = makeMesh('hull_keel_skeg', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, L.hullLen * 0.64, 0.02 * S, 2, 2.5)), matLowerHull);
    keelSkeg.position.set(0, 0.11 * S, -0.10 * L.halfL);
    const deckNonSlip = makeMesh('combat_deck_pad', bakeConvexEdgeHighlight(makeRoundedBox(L.beamW * 0.78, 0.06 * S, L.hullLen * 0.76, 0.018 * S, 2, 2.6)), matDeck);
    deckNonSlip.position.set(0, L.deckY + 0.015 * S, -0.06 * L.halfL);
    const bowRamPlate = makeMesh('bow_armored_prow', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.68 * S, 0.34 * S, 0.03 * S, 2, 2.4)), matDarkIron);
    bowRamPlate.rotation.x = -0.32;
    bowRamPlate.position.set(0, L.deckY * 0.88, L.halfL - 0.12 * S);
    chassisPivot.add(keelSkeg, deckNonSlip, bowRamPlate);

    // ---- 2. Twin Scorpion Pincer Bow Sponsons + Torpedo Bays + Rub Rails ----
    const warheadGeo = makeLatheProfile([[0, 0], [0.052 * S, 0.01 * S], [0.052 * S, 0.10 * S], [0.028 * S, 0.16 * S], [0, 0.18 * S]], 10);
    warheadGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sponson = makeMesh(`bow_pincer_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.44 * S, 1.58 * S, 0.045 * S, 2, 2.4, 0.86)), matArmor);
        sponson.position.set(sgn * (L.halfW * 0.84), L.deckY - 0.12 * S, 0.42 * L.halfL);
        sponson.rotation.y = -sgn * 0.20;
        chassisPivot.add(sponson);

        const decPlate = makeMesh(`hull_livery_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, 0.32 * S, 0.78 * S, 0.01 * S, 1, 2.6)), matArmor);
        decPlate.position.set(sgn * (L.halfW * 0.99), L.deckY - 0.12 * S, 0.36 * L.halfL);
        decPlate.rotation.y = -sgn * 0.20;
        chassisPivot.add(decPlate);
        mountSurfaceDecal(`hull_livery_${tag}`, decPlate, matHullDecal, [0.68 * S, 0.26 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, parent: chassisPivot
        });

        const torpBay = makeMesh(`torpedo_bay_${tag}`, makeRecessedPanel(0.28 * S, 0.26 * S, 0.10 * S, 0.026 * S, 0.055 * S, 0.008 * S), matDarkIron);
        torpBay.position.set(sgn * (L.halfW * 0.68), L.deckY - 0.12 * S, 0.42 * L.halfL + 0.76 * S);
        torpBay.rotation.y = -sgn * 0.20;
        chassisPivot.add(torpBay);

        for (const dy of [-0.055 * S, 0.055 * S]) {
            const torpedo = makeMesh(`torpedo_nose_${tag}_${dy > 0 ? 'u' : 'd'}`, warheadGeo, matBrass);
            torpedo.position.set(sgn * (L.halfW * 0.68), L.deckY - 0.12 * S + dy, 0.42 * L.halfL + 0.74 * S);
            torpedo.rotation.y = -sgn * 0.20;
            chassisPivot.add(torpedo);
        }

        const rubRailPts = [
            [sgn * L.halfW * 0.85, L.deckY * 0.86, -L.halfL + 0.06 * S],
            [sgn * L.halfW * 1.00, L.deckY * 0.93, -L.halfL * 0.42],
            [sgn * L.halfW * 1.02, L.deckY * 0.93, 0.06 * L.halfL],
            [sgn * L.halfW * 0.84, L.deckY * 0.98, 0.52 * L.halfL]
        ];
        const rubRailGeo = makeTaperedTube(rubRailPts, 0.055 * S, 14, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        chassisPivot.add(makeMesh(`hull_rub_rail_${tag}`, rubRailGeo, matDeck));
        rubRailGeo.dispose();

        const navPod = makeMesh(`nav_light_pod_${tag}`, makeRoundedBox(0.11 * S, 0.11 * S, 0.16 * S, 0.02 * S, 1, 2.5), matDarkIron);
        navPod.position.set(sgn * (L.bridgeW * 0.5 + 0.06 * S), L.bridgeRoofY - 0.04 * S, L.bridgeFrontZ - 0.18 * S);
        const navLens = makeMesh(`nav_light_lens_${tag}`, makeRoundedBox(0.065 * S, 0.065 * S, 0.05 * S, 0.015 * S, 1, 2.8), sgn > 0 ? matNavPort : matNavStbd, false);
        navLens.position.set(sgn * (L.bridgeW * 0.5 + 0.085 * S), L.bridgeRoofY - 0.04 * S, L.bridgeFrontZ - 0.11 * S);
        chassisPivot.add(navPod, navLens);

        for (const bz of [-0.72 * L.halfL, 0.72 * L.halfL]) {
            const bollard = makeMesh(`deck_bollard_${tag}_${bz > 0 ? 'f' : 'r'}`, makeRoundedBox(0.09 * S, 0.12 * S, 0.14 * S, 0.02 * S, 1, 2.5), matSteel);
            bollard.position.set(sgn * (L.halfW * 0.62), L.deckY + 0.06 * S, bz);
            chassisPivot.add(bollard);
        }
    }
    warheadGeo.dispose();

    // ---- 3. Open-Pillar 3-Sided Glazed Armored Wheelhouse + Interior + Hinged Hatch ----
    const bridgeBase = markNamedPart(makeMesh('wheelhouse_lower_bulkhead', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, 0.52 * S, L.bridgeD, 0.04 * S, 2, 2.5, 0.94)), matArmor));
    bridgeBase.position.set(0, L.deckY + 0.22 * S, L.bridgeCenterZ);
    chassisPivot.add(bridgeBase);

    const hatchRecess = makeMesh('wheelhouse_rear_alcove', makeRecessedPanel(0.58 * S, 0.92 * S, 0.18 * S, 0.045 * S, 0.13 * S, 0.012 * S, { face: '-z' }), matDarkIron);
    hatchRecess.position.set(0, L.deckY + 0.52 * S, L.bridgeRearZ - 0.04 * S);
    chassisPivot.add(hatchRecess);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', chassisPivot, [0.24 * S, L.deckY + 0.52 * S, L.bridgeRearZ - 0.08 * S], {
        role: 'door_hinge', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-105, 0] }
    }));
    const hatchHost = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [0, 0, 0] });
    const hatchPanel = makeMesh('wheelhouse_hatch_door', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.82 * S, 0.06 * S, 0.018 * S, 2, 2.5)), matHull);
    hatchPanel.position.set(-0.24 * S, 0, -0.025 * S);
    const hatchWheelGeo = new THREE.TorusGeometry(0.085 * S, 0.016 * S, 6, 12);
    const hatchWheel = makeMesh('hatch_dog_wheel', hatchWheelGeo, matBrass);
    hatchWheel.position.set(-0.34 * S, 0.02 * S, -0.068 * S);
    hatchHost.add(hatchPanel, hatchWheel);
    hatchWheelGeo.dispose();

    const pBotY = L.bridgeBeltY - 0.04 * S;
    const pTopY = L.bridgeRoofY + 0.02 * S;
    const pBotX = L.bridgeW * 0.45;
    const pTopX = L.bridgeW * 0.39;
    const fBotZ = L.bridgeFrontZ - 0.04 * S;
    const fTopZ = L.bridgeFrontZ - 0.24 * S;
    const rBotZ = L.bridgeRearZ + 0.06 * S;
    const rTopZ = L.bridgeRearZ + 0.10 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bridge_pillar_f_${tag}`, [sgn * pBotX, pBotY, fBotZ], [sgn * pTopX, pTopY, fTopZ], 0.042 * S, matDarkIron, { parent: chassisPivot, embed: 0.03 * S });
        makeStrutBetween(`bridge_pillar_m_${tag}`, [sgn * pBotX, pBotY, L.bridgeCenterZ], [sgn * pTopX, pTopY, L.bridgeCenterZ], 0.038 * S, matDarkIron, { parent: chassisPivot, embed: 0.03 * S });
        makeStrutBetween(`bridge_pillar_r_${tag}`, [sgn * pBotX, pBotY, rBotZ], [sgn * pTopX, pTopY, rTopZ], 0.044 * S, matDarkIron, { parent: chassisPivot, embed: 0.03 * S });

        const sideGlass = makeMesh(`bridge_side_glass_${tag}`, makeRoundedBox(0.032 * S, 0.56 * S, L.bridgeD * 0.78, 0.008 * S, 1, 2.8), matGlass, false);
        sideGlass.userData.aoOccluder = false;
        sideGlass.position.set(sgn * ((pBotX + pTopX) * 0.5), (L.bridgeBeltY + L.bridgeRoofY) * 0.5, L.bridgeCenterZ - 0.04 * S);
        sideGlass.rotation.z = sgn * 0.12;
        chassisPivot.add(sideGlass);
    }

    const frontWindshield = makeMesh('bridge_front_windshield', makeRoundedBox(L.bridgeW * 0.80, 0.62 * S, 0.036 * S, 0.01 * S, 1, 2.8), matGlass, false);
    frontWindshield.userData.aoOccluder = false;
    frontWindshield.position.set(0, (L.bridgeBeltY + L.bridgeRoofY) * 0.5, (fBotZ + fTopZ) * 0.5);
    frontWindshield.rotation.x = -0.28;
    const rearWallUpper = makeMesh('bridge_rear_upper_wall', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.84, 0.68 * S, 0.14 * S, 0.025 * S, 2, 2.5)), matArmor);
    rearWallUpper.position.set(0, (L.bridgeBeltY + L.bridgeRoofY) * 0.5, rBotZ);
    const bridgeRoof = markNamedPart(makeMesh('wheelhouse_armored_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.94, 0.13 * S, L.bridgeD * 0.96, 0.032 * S, 2, 2.5)), matArmor));
    bridgeRoof.position.set(0, L.bridgeRoofY + 0.04 * S, L.bridgeCenterZ - 0.04 * S);
    const roofVisorBrow = makeMesh('wheelhouse_visor_brow', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.92, 0.06 * S, 0.28 * S, 0.016 * S, 2, 2.5)), matDarkIron);
    roofVisorBrow.position.set(0, L.bridgeRoofY + 0.02 * S, fTopZ + 0.12 * S);
    roofVisorBrow.rotation.x = 0.20;
    chassisPivot.add(frontWindshield, rearWallUpper, bridgeRoof, roofVisorBrow);

    mountSurfaceDecal('roof_unit_stencil', bridgeRoof, matRoofDecal, [0.58 * S, 0.58 * S], {
        face: '+y', offsetUV: [0, -0.24 * S], surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    // Bridge Interior (Helm Console + 512px Sonar MFD + Wheel + Helmsman Seat)
    const helmConsole = makeMesh('helm_console_box', bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.68, 0.34 * S, 0.36 * S, 0.025 * S, 2, 2.5)), matDarkIron);
    helmConsole.position.set(0, L.bridgeBeltY + 0.02 * S, L.bridgeFrontZ - 0.34 * S);
    const helmScreenHost = makeMesh('helm_mfd_bezel', makeRoundedBox(0.46 * S, 0.22 * S, 0.04 * S, 0.008 * S, 1, 2.8), matDarkIron);
    helmScreenHost.position.set(0, L.bridgeBeltY + 0.18 * S, L.bridgeFrontZ - 0.38 * S);
    helmScreenHost.rotation.x = -0.45;
    const helmWheelGeo = new THREE.TorusGeometry(0.13 * S, 0.018 * S, 6, 14);
    const helmWheel = makeMesh('helm_steering_wheel', helmWheelGeo, matBrass);
    helmWheel.position.set(0.18 * S, L.bridgeBeltY + 0.12 * S, L.bridgeFrontZ - 0.56 * S);
    helmWheel.rotation.x = -0.35;
    const seatBase = makeMesh('helmsman_seat_cushion', makeRoundedBox(0.42 * S, 0.12 * S, 0.40 * S, 0.03 * S, 2, 2.4), matDeck);
    seatBase.position.set(0.18 * S, L.bridgeBeltY - 0.10 * S, L.bridgeCenterZ - 0.14 * S);
    const seatBack = makeMesh('helmsman_seat_back', makeRoundedBox(0.40 * S, 0.46 * S, 0.10 * S, 0.03 * S, 2, 2.4), matDeck);
    seatBack.position.set(0.18 * S, L.bridgeBeltY + 0.14 * S, L.bridgeCenterZ - 0.30 * S);
    seatBack.rotation.x = -0.14;
    chassisPivot.add(helmConsole, helmScreenHost, helmWheel, seatBase, seatBack);
    helmWheelGeo.dispose();

    mountSurfaceDecal('helm_sonar_screen', helmScreenHost, matSonarMfd, [0.40 * S, 0.18 * S], {
        face: '-z', surfaceOffset: 0.004 * S, parent: chassisPivot
    });

    // ---- 4. Hero Asymmetry: Spinning Roof Radar + Port Whip Antenna + Starboard Life-Ring & Searchlight ----
    const mastZ = L.bridgeCenterZ - 0.34 * S;
    const mastTopY = L.bridgeRoofY + 0.62 * S;
    makeStrutBetween('radar_mast_post_c', [0, L.bridgeRoofY + 0.06 * S, mastZ], [0, mastTopY, mastZ - 0.06 * S], 0.042 * S, matSteel, { parent: chassisPivot, embed: 0.03 * S });
    makeStrutBetween('radar_mast_strut_l', [0.22 * S, L.bridgeRoofY + 0.06 * S, mastZ + 0.14 * S], [0, mastTopY - 0.16 * S, mastZ - 0.04 * S], 0.024 * S, matDarkIron, { parent: chassisPivot, embed: 0.02 * S });
    makeStrutBetween('radar_mast_strut_r', [-0.22 * S, L.bridgeRoofY + 0.06 * S, mastZ + 0.14 * S], [0, mastTopY - 0.16 * S, mastZ - 0.04 * S], 0.024 * S, matDarkIron, { parent: chassisPivot, embed: 0.02 * S });

    const radarPivot = markNamedPart(mountPivotAtLocal('radar_pivot', chassisPivot, [0, mastTopY + 0.03 * S, mastZ - 0.06 * S], {
        role: 'radar_spin', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'y' }
    }));
    const radarHub = makeMesh('radar_pedestal_hub', makeRoundedBox(0.16 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5), matArmor);
    const radarBar = makeMesh('radar_scanner_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.075 * S, 0.11 * S, 0.018 * S, 2, 2.5)), matSteel);
    radarBar.position.set(0, 0.075 * S, 0);
    radarPivot.add(radarHub, radarBar);

    // Port-side (+X) asymmetric whip comms antenna + GPS dome
    const commsBase = makeMesh('comms_antenna_base', makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.02 * S, 1, 2.5), matDarkIron);
    commsBase.position.set(L.bridgeW * 0.34, L.bridgeRoofY + 0.12 * S, mastZ + 0.08 * S);
    const whipGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.012 * S, 0.55 * S], [0.005 * S, 1.05 * S], [0, 1.06 * S]], 8);
    const whipAntenna = makeMesh('comms_whip_antenna', whipGeo, matSteel);
    whipAntenna.position.set(L.bridgeW * 0.34, L.bridgeRoofY + 0.14 * S, mastZ + 0.08 * S);
    whipAntenna.rotation.x = -0.14;
    chassisPivot.add(commsBase, whipAntenna);
    whipGeo.dispose();

    // Starboard-side (-X) asymmetric rescue life-ring + bridge searchlight
    const lifeRingGeo = new THREE.TorusGeometry(0.19 * S, 0.052 * S, 8, 16);
    lifeRingGeo.rotateY(Math.PI * 0.5);
    const lifeRing = makeMesh('rescue_life_ring', lifeRingGeo, matLifeRing);
    lifeRing.position.set(-L.bridgeW * 0.50 - 0.03 * S, L.deckY + 0.30 * S, L.bridgeCenterZ - 0.18 * S);
    const searchHousing = makeMesh('bridge_searchlight_body', makeRoundedBox(0.16 * S, 0.16 * S, 0.22 * S, 0.035 * S, 2, 2.4), matDarkIron);
    searchHousing.position.set(-L.bridgeW * 0.32, L.bridgeRoofY + 0.18 * S, fTopZ + 0.04 * S);
    const searchLens = makeMesh('bridge_searchlight_lens', makeRoundedBox(0.11 * S, 0.11 * S, 0.04 * S, 0.02 * S, 1, 2.8), matSearchlight, false);
    searchLens.position.set(-L.bridgeW * 0.32, L.bridgeRoofY + 0.18 * S, fTopZ + 0.15 * S);
    chassisPivot.add(lifeRing, searchHousing, searchLens);
    lifeRingGeo.dispose();

    // ---- 5. Bow Autocannon Turret (Self-Shot-Safe buildElevatedTurret) ----
    const barbetteGeo = makeLatheProfile([[0, 0], [0.44 * S, 0], [0.40 * S, 0.14 * S], [0, 0.14 * S]], 14);
    const barbette = makeMesh('bow_turret_barbette', barbetteGeo, matArmor);
    barbette.position.set(0, L.deckY - 0.02 * S, L.turretZ);
    chassisPivot.add(barbette);
    barbetteGeo.dispose();

    const bowTurret = buildElevatedTurret(chassisPivot, {
        scale: S, baseY: L.deckY + 0.10 * S, turretZ: L.turretZ,
        frontDeckY: L.deckY + 0.24 * S, trunnionHeight: 0.24 * S,
        cradleHalfW: 0.21 * S, barrelOffsetZ: 0.14 * S, recoilStroke: 0.14 * S
    }, { frame: matDarkIron, trim: matSteel, armor: matArmor });

    const pitchOffset = makeOffsetGroup(bowTurret.barrelPitch, 'bow_cannon_pitch_offset', { rot: [-turretElevation * 0.22, 0, 0] });
    const turretReceiver = makeMesh('bow_cannon_receiver', bakeConvexEdgeHighlight(makeRoundedBox(bowTurret.cradleInnerHalfW * 1.84, 0.26 * S, 0.62 * S, 0.03 * S, 2, 2.5)), matArmor);
    turretReceiver.position.set(0, 0.02 * S, 0.06 * S);
    const opticPod = makeMesh('bow_cannon_optic_pod', makeRoundedBox(0.14 * S, 0.12 * S, 0.22 * S, 0.02 * S, 1, 2.5), matDarkIron);
    opticPod.position.set(0.08 * S, 0.19 * S, 0.08 * S);
    const opticLens = makeMesh('bow_cannon_optic_lens', makeRoundedBox(0.08 * S, 0.06 * S, 0.03 * S, 0.01 * S, 1, 2.8), matCoreGlow, false);
    opticLens.position.set(0.08 * S, 0.19 * S, 0.19 * S);
    const ammoDrumGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.18 * S], [0, 0.18 * S]], 12);
    ammoDrumGeo.rotateZ(-Math.PI * 0.5);
    const ammoDrum = makeMesh('bow_cannon_ammo_drum', ammoDrumGeo, matDarkIron);
    ammoDrum.position.set(bowTurret.cradleInnerHalfW * 0.90, 0.01 * S, 0.02 * S);
    pitchOffset.add(turretReceiver, opticPod, opticLens, ammoDrum);
    ammoDrumGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.22 * S], [0.036 * S, 0.24 * S],
        [0.034 * S, 0.86 * S], [0.048 * S, 0.88 * S], [0.048 * S, 1.00 * S],
        [0.024 * S, 1.00 * S], [0.024 * S, 0.92 * S], [0, 0.92 * S]
    ], 10);
    barrelGeo.rotateX(Math.PI * 0.5);
    const recoilOffset = makeOffsetGroup(bowTurret.recoilPivot, 'bow_cannon_recoil_offset', { pos: [0, 0, 0] });
    for (const dx of [-0.075 * S, 0.075 * S]) {
        const bMesh = makeMesh(`bow_cannon_barrel_${dx > 0 ? 'l' : 'r'}`, barrelGeo, matSteel);
        bMesh.position.set(dx, 0.02 * S, 0.20 * S);
        recoilOffset.add(bMesh);
    }
    barrelGeo.dispose();

    addSocket('turret_muzzle', bowTurret.recoilPivot, [0, 0.02 * S, 1.24 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    // ---- 6. Signature Scorpion Tail Overhead Stinger Railgun (Structure Toggle) ----
    let stingerArmPivot = null;
    if (L.hasScorpionTailCannon) {
        const stingerBasePivot = markNamedPart(mountPivotAtLocal('stinger_base_pivot', chassisPivot, [0, L.deckY + 0.04 * S, L.stingerZ], {
            role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-45, 45] }
        }));
        const baseRingGeo = makeLatheProfile([[0, 0], [0.46 * S, 0], [0.42 * S, 0.20 * S], [0, 0.20 * S]], 14);
        const baseRing = makeMesh('stinger_turntable_base', baseRingGeo, matDarkIron);
        stingerBasePivot.add(baseRing);
        baseRingGeo.dispose();

        for (const sgn of [-1, 1]) {
            const cheek = makeMesh(`stinger_cheek_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.36 * S, 0.42 * S, 0.02 * S, 2, 2.5)), matArmor);
            cheek.position.set(sgn * 0.22 * S, 0.26 * S, -0.02 * S);
            stingerBasePivot.add(cheek);
        }

        stingerArmPivot = markNamedPart(mountPivotAtLocal('stinger_arm_pivot', stingerBasePivot, [0, 0.34 * S, -0.02 * S], {
            role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 16] }
        }));
        const stingerHost = makeOffsetGroup(stingerArmPivot, 'stinger_arm_offset', { rot: [-turretElevation * 0.26, 0, 0] });

        const tailPts = [
            [0, 0.0, 0.0],
            [0, 0.46 * S, -0.44 * S],
            [0, 1.12 * S, -0.50 * S],
            [0, 1.56 * S, -0.04 * S],
            [0, 1.62 * S, 0.62 * S]
        ];
        const tailRadii = [0.16 * S, 0.145 * S, 0.13 * S, 0.12 * S, 0.11 * S];
        const tailSpineGeo = makeTaperedTube(tailPts, tailRadii, 16, 10, { profile: 'rect', normalHint: [0, 1, 0] });
        stingerHost.add(markNamedPart(makeMesh('scorpion_tail_spine', tailSpineGeo, matDarkIron)));
        tailSpineGeo.dispose();

        const segAnchors = [
            { pos: [0, 0.42 * S, -0.44 * S], rotX: -0.68, w: 0.44 * S },
            { pos: [0, 0.88 * S, -0.54 * S], rotX: -0.18, w: 0.42 * S },
            { pos: [0, 1.34 * S, -0.34 * S], rotX: 0.62, w: 0.40 * S },
            { pos: [0, 1.66 * S, 0.16 * S], rotX: 1.38, w: 0.38 * S }
        ];
        segAnchors.forEach((seg, idx) => {
            const plate = makeMesh(`scorpion_carapace_seg_${idx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(seg.w, 0.14 * S, 0.34 * S, 0.028 * S, 2, 2.4, 0.88)), matArmor);
            plate.position.set(seg.pos[0], seg.pos[1], seg.pos[2]);
            plate.rotation.x = seg.rotX;
            stingerHost.add(plate);
        });

        // Overhead Stinger Railgun Emitter Head
        const stingerBody = makeMesh('stinger_railgun_body', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.28 * S, 0.72 * S, 0.035 * S, 2, 2.4)), matHull);
        stingerBody.position.set(0, 1.62 * S, 0.82 * S);
        const railUpper = makeMesh('stinger_rail_upper', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.075 * S, 0.74 * S, 0.014 * S, 2, 2.5)), matSteel);
        railUpper.position.set(0, 1.71 * S, 1.24 * S);
        const railLower = makeMesh('stinger_rail_lower', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.075 * S, 0.74 * S, 0.014 * S, 2, 2.5)), matSteel);
        railLower.position.set(0, 1.53 * S, 1.24 * S);
        const stingerCore = makeMesh('stinger_energy_core', makeRoundedBox(0.08 * S, 0.07 * S, 0.62 * S, 0.012 * S, 1, 2.8), matCoreGlow, false);
        stingerCore.position.set(0, 1.62 * S, 1.18 * S);
        const stingerTipSpike = makeMesh('stinger_upper_claw', bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.12 * S, 0.26 * S, 0.016 * S, 2, 2.4)), matBrass);
        stingerTipSpike.position.set(0, 1.79 * S, 0.94 * S);
        stingerTipSpike.rotation.x = 0.28;
        stingerHost.add(stingerBody, railUpper, railLower, stingerCore, stingerTipSpike);

        buildTelescopingPiston(
            'stinger_lift_piston',
            stingerBasePivot, [0, 0.18 * S, 0.30 * S],
            stingerHost, [0, 0.44 * S, -0.34 * S],
            [0.042 * S, 0.024 * S],
            { cylinder: matDarkIron, rod: matSteel },
            { maxStrokeRatio: 2.0 }
        );

        addSocket('pintle_mount', stingerHost, [0, 1.62 * S, 1.64 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'weapon_ranged'] });
    } else {
        const aftCrate = makeMesh('aft_tactical_crate', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.42 * S, 0.78 * S, 0.032 * S, 2, 2.5)), matArmor);
        aftCrate.position.set(0, L.deckY + 0.22 * S, L.stingerZ);
        const crateLid = makeMesh('aft_crate_lid', bakeConvexEdgeHighlight(makeRoundedBox(1.10 * S, 0.07 * S, 0.82 * S, 0.018 * S, 2, 2.5)), matDarkIron);
        crateLid.position.set(0, L.deckY + 0.44 * S, L.stingerZ);
        chassisPivot.add(aftCrate, crateLid);
        addSocket('pintle_mount', chassisPivot, [0, L.deckY + 0.48 * S, L.stingerZ], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });
    }

    // ---- 7. Stern Propulsion: Dual Shrouded Brass Propellers + Twin Articulated Rudders + Exhausts ----
    const nozzleGeo = makeLatheProfile([
        [L.rProp + 0.025 * S, 0], [L.rProp + 0.068 * S, 0],
        [L.rProp + 0.068 * S, 0.24 * S], [L.rProp + 0.025 * S, 0.24 * S],
        [L.rProp + 0.025 * S, 0]
    ], 14);
    nozzleGeo.rotateX(Math.PI * 0.5);

    const spinnerGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.056 * S, 0.08 * S], [0, 0.14 * S]], 10);
    spinnerGeo.rotateX(-Math.PI * 0.5);

    const bladeProfile = [[-0.03 * S, 0.02 * S], [0.03 * S, 0.02 * S], [0.062 * S, L.rProp * 0.78], [0.02 * S, L.rProp * 0.96], [-0.035 * S, L.rProp * 0.84]];
    const bladeGeo = makeBeveledExtrude(bladeProfile, 0.016 * S, 0.004 * S, { bevelSegments: 1 });

    const rudderProfile = [[-0.04 * S, -0.22 * S], [0.16 * S, -0.18 * S], [0.18 * S, 0.20 * S], [-0.04 * S, 0.22 * S]];
    const rudderGeo = makeBeveledExtrude(rudderProfile, 0.042 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 });

    const stackGeo = makeLatheProfile([[0.045 * S, 0], [0.062 * S, 0], [0.062 * S, 0.20 * S], [0.045 * S, 0.20 * S], [0.045 * S, 0]], 10);
    stackGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.propOffsetX;

        const nozzle = makeMesh(`kort_nozzle_${tag}`, nozzleGeo, matDarkIron);
        nozzle.position.set(px, L.propY, L.propZ - 0.12 * S);
        chassisPivot.add(nozzle);

        makeStrutBetween(`prop_shaft_${tag}`, [px, L.propY + 0.06 * S, -L.halfL + 0.26 * S], [px, L.propY, L.propZ], 0.032 * S, matSteel, { parent: chassisPivot, embed: 0.04 * S });
        makeStrutBetween(`nozzle_pylon_${tag}`, [px, L.propY + L.rProp + 0.03 * S, L.propZ], [px, L.deckY * 0.62, -L.halfL + 0.08 * S], 0.032 * S, matDarkIron, { parent: chassisPivot, embed: 0.03 * S });

        const propPivot = markNamedPart(mountPivotAtLocal(`prop_${tag}_pivot`, chassisPivot, [px, L.propY, L.propZ], {
            role: 'propeller_spin', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        propPivot.add(makeMesh(`prop_hub_${tag}`, spinnerGeo, matBrass));
        for (let b = 0; b < 4; b++) {
            const blade = makeMesh(`prop_blade_${tag}_${b + 1}`, bladeGeo, matBrass);
            blade.rotation.z = (b * Math.PI) * 0.5;
            blade.rotation.y = 0.42;
            propPivot.add(blade);
        }

        const rudderPivot = markNamedPart(mountPivotAtLocal(`rudder_${tag}_pivot`, chassisPivot, [px, L.propY + 0.06 * S, L.rudderZ], {
            role: 'rudder_steer', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] }
        }));
        const rudderMesh = makeMesh(`rudder_blade_${tag}`, rudderGeo, matArmor);
        rudderMesh.position.set(0, -0.04 * S, -0.04 * S);
        rudderPivot.add(rudderMesh);
        makeStrutBetween(`rudder_stock_${tag}`, [px, L.propY + 0.22 * S, L.rudderZ], [px, L.deckY * 0.72, -L.halfL + 0.04 * S], 0.026 * S, matSteel, { parent: chassisPivot, embed: 0.03 * S });

        const exhaust = makeMesh(`stern_exhaust_${tag}`, stackGeo, matSteel);
        exhaust.position.set(sgn * (L.halfW * 0.56), L.deckY * 0.68, -L.halfL - 0.14 * S);
        chassisPivot.add(exhaust);

        addSocket(`thruster_fx_${sgn > 0 ? 1 : 2}`, chassisPivot, [px, L.propY, L.propZ - 0.14 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    nozzleGeo.dispose();
    spinnerGeo.dispose();
    bladeGeo.dispose();
    rudderGeo.dispose();
    stackGeo.dispose();

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('driver_seat', chassisPivot, [0.18 * S, L.bridgeBeltY - 0.04 * S, L.bridgeCenterZ - 0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });

    addAutoCollider([hullMesh, deckNonSlip], { name: 'col_gunboat_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider([bridgeBase, bridgeRoof], { name: 'col_gunboat_wheelhouse', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(bowTurret.turretYaw, { name: 'col_bow_turret', type: 'box', parentNode: bowTurret.turretYaw, layer: 'vehicle' });
    if (stingerArmPivot) {
        addAutoCollider(stingerArmPivot, { name: 'col_scorpion_stinger', type: 'box', parentNode: stingerArmPivot, layer: 'vehicle' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            hullLength: Number(L.hullLen.toFixed(4)),
            beamWidth: Number(L.beamW.toFixed(4)),
            propRadius: Number(L.rProp.toFixed(4)),
            wheelRadius: Number(L.rProp.toFixed(4)),
            wheelbase: Number((L.hullLen * 0.62).toFixed(4))
        }
    });
}