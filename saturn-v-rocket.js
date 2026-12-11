// Asset: saturn_v_rocket | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Multi-stage Saturn V orbital launch vehicle on Complex 39A blast plinth with asymmetric umbilical gantry tower.

export const meta = {
    id: 'saturn_v_rocket',
    name: 'Saturn V Orbital Launch Rocket',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'launch_vehicle'],
    sceneTags: ['rocket', 'saturn', 'space', 'launchpad', 'spacecraft', 'landmark', 'tower', 'apollo'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_classic', options: ['apollo_classic', 'lunar_stealth', 'orbital_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        hasLaunchTower: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apollo Launchpad 39A', values: { colorway: 'apollo_classic', accentColor: '', spireRatio: 1.0, hasLaunchTower: true, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Standalone Rocket Pad', values: { colorway: 'apollo_classic', accentColor: '', spireRatio: 0.9, hasLaunchTower: false, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Heavy Orbital Complex', values: { colorway: 'orbital_amber', accentColor: '', spireRatio: 1.15, hasLaunchTower: true, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Countdown Ignition', values: { colorway: 'apollo_classic', accentColor: '#FF9E2C', spireRatio: 1.05, hasLaunchTower: true, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Lunar Stealth Booster', values: { colorway: 'lunar_stealth', accentColor: '#00E5FF', spireRatio: 1.0, hasLaunchTower: false, hasFloodlights: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lunar_command_module', 'crawler_transporter', 'mission_control_radar', 'astronaut_eva_suit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_classic', 'lunar_stealth', 'orbital_amber'], 'apollo_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.15, 1.0);
    const hasLaunchTower = options.hasLaunchTower !== undefined ? Boolean(options.hasLaunchTower) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, hasLaunchTower, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apollo_classic: {
            hull: '#F2F4F7', trim: '#262B33', tower: '#C84332',
            metal: '#B8C4D0', nozzle: '#3A414A', concrete: '#7A828E', glow: '#FF9E2C'
        },
        lunar_stealth: {
            hull: '#D8DEE8', trim: '#1E232B', tower: '#3D526B',
            metal: '#A6B5C6', nozzle: '#2B313B', concrete: '#5E6673', glow: '#00E5FF'
        },
        orbital_amber: {
            hull: '#F5EFE6', trim: '#32363E', tower: '#D47A2A',
            metal: '#C9B896', nozzle: '#41464F', concrete: '#857F76', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = 10.6 * S;
    const plinthD = 9.4 * S;
    const plinthBaseH = 0.58 * S;
    const plinthH = 2.35 * S;
    const deckY = plinthBaseH + plinthH - 0.04 * S;
    const engineH = 1.38 * S;
    const rocketBaseY = deckY + engineH;

    const rS1 = 1.78 * S;
    const rS2 = 1.75 * S;
    const rS3 = 1.18 * S;
    const rCSM = 0.74 * S;
    const rNozzle = 0.54 * S;

    const hS1 = 7.45 * S * spireRatio;
    const hInter1 = 1.32 * S * spireRatio;
    const hS2 = 5.25 * S * spireRatio;
    const hTaper = 1.28 * S * spireRatio;
    const hS3 = 2.85 * S * spireRatio;
    const hSLA = 1.52 * S * spireRatio;
    const hSM = 1.22 * S * spireRatio;
    const hCM = 0.84 * S * spireRatio;
    const hLES = 2.15 * S * spireRatio;

    const L = strictLayout({
        S, spireRatio, plinthW, plinthD, plinthBaseH, plinthH, deckY, engineH, rocketBaseY,
        rS1, rS2, rS3, rCSM, rNozzle,
        hS1, hInter1, hS2, hTaper, hS3, hSLA, hSM, hCM, hLES,
        towerX: -3.75 * S, towerZ: -0.25 * S, towerW: 2.15 * S, towerD: 2.15 * S,
        towerH: (engineH + hS1 + hInter1 + hS2 + hTaper + hS3 + hSLA + hSM + 0.65 * S)
    });

    const matHull = makeMat('mat_saturn_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.04,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.25,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_saturn_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.64, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.22
    });
    const matTower = makeMat('mat_saturn_tower', 'cloth_accent', {
        color: pal.tower, roughness: 0.54, metalness: 0.24, hdrMetalness: 0.48
    });
    const matMetal = makeMat('mat_saturn_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matNozzle = makeMat('mat_saturn_nozzle', 'metal_hardware', {
        color: pal.nozzle, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.82
    });
    const matConcrete = makeMat('mat_saturn_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02
    });
    const matGlass = makeMat('mat_saturn_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.66, depthWrite: false
    });
    const matGlow = makeMat('mat_saturn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.70 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.70,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_saturn_hull) matByName.mat_saturn_hull.color.set(p.hull);
        if (matByName.mat_saturn_trim) matByName.mat_saturn_trim.color.set(p.trim);
        if (matByName.mat_saturn_tower) matByName.mat_saturn_tower.color.set(p.tower);
        if (matByName.mat_saturn_metal) matByName.mat_saturn_metal.color.set(p.metal);
        if (matByName.mat_saturn_nozzle) matByName.mat_saturn_nozzle.color.set(p.nozzle);
        if (matByName.mat_saturn_concrete) matByName.mat_saturn_concrete.color.set(p.concrete);
        if (matByName.mat_saturn_glow) {
            matByName.mat_saturn_glow.color.set(g);
            setDayEmissive(matByName.mat_saturn_glow, g, 0.30);
            setNightEmissive(matByName.mat_saturn_glow, g, 1.70);
        }
    });

    // ---- 1. Mobile Launchpad Blast Plinth ----
    const padGroup = makeGroup('launchpad_base_group');
    animGroup.add(padGroup);

    const baseStep = markNamedPart(makeMesh('launchpad_foundation_step', makeRoundedBox(L.plinthW + 1.1 * S, L.plinthBaseH, L.plinthD + 1.1 * S, 0.12 * S, 2, 2.45), matTrim));
    baseStep.position.set(0, L.plinthBaseH * 0.5, 0);
    padGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh('launchpad_blast_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, 2, 2.5, 0.94), matConcrete));
    plinth.position.set(0, L.plinthBaseH + L.plinthH * 0.5 - 0.04 * S, 0);
    padGroup.add(plinth);

    const blastDeckPlate = markNamedPart(makeMesh('launchpad_blast_deck', makeRoundedBox(L.plinthW * 0.88, 0.22 * S, L.plinthD * 0.86, 0.06 * S, 1, 2.4), matNozzle));
    blastDeckPlate.position.set(0, L.deckY + 0.07 * S, 0);
    padGroup.add(blastDeckPlate);

    const flameTrenchFront = markNamedPart(makeMesh('launchpad_flame_trench_f', makeRecessedPanel(3.4 * S, 1.55 * S, 0.56 * S, 0.28 * S, 0.38 * S, 0.05 * S), matTrim));
    flameTrenchFront.position.set(0, L.plinthBaseH + 0.82 * S, L.plinthD * 0.5 - 0.06 * S);
    padGroup.add(flameTrenchFront);

    const flameTrenchBack = markNamedPart(makeMesh('launchpad_flame_trench_b', makeRecessedPanel(3.4 * S, 1.55 * S, 0.56 * S, 0.28 * S, 0.38 * S, 0.05 * S, { upAxis: '-z' }), matTrim));
    flameTrenchBack.position.set(0, L.plinthBaseH + 0.82 * S, -L.plinthD * 0.5 + 0.06 * S);
    padGroup.add(flameTrenchBack);

    const bunkerVestibule = markNamedPart(makeMesh('launchpad_bunker_entry', makeRecessedPanel(1.75 * S, 1.48 * S, 0.54 * S, 0.22 * S, 0.36 * S, 0.04 * S), matNozzle));
    bunkerVestibule.position.set(3.25 * S, L.plinthBaseH + 0.78 * S, L.plinthD * 0.5 - 0.04 * S);
    padGroup.add(bunkerVestibule);

    const matPadPlaque = makeCanvasDecal('mat_saturn_pad_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F2F4F7';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PAD 39A · SATURN V', w * 0.5, h * 0.58, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(68, h * 0.74, w - 136, 16);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('launchpad_plaque_sign', plinth, matPadPlaque, [2.75 * S, 0.74 * S], {
        face: '+z', offsetUV: [0, 0.68 * S], surfaceOffset: 0.020 * S, parent: padGroup
    });

    const bollardGeo = makeRoundedBox(0.38 * S, 0.82 * S, 0.38 * S, 0.06 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bol = makeMesh(`launchpad_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matTower);
            bol.position.set(sx * (L.plinthW * 0.44), L.deckY + 0.36 * S, sz * (L.plinthD * 0.43));
            padGroup.add(bol);
        }
    }
    bollardGeo.dispose();

    const flamePitRingGeo = makeLatheProfile([
        [0, 0], [L.rS1 * 1.22, 0], [L.rS1 * 1.28, 0.22 * S], [L.rS1 * 1.02, 0.28 * S], [0, 0.28 * S]
    ], lodSeg(20, 12));
    const flamePitRing = makeMesh('launchpad_blast_ring', flamePitRingGeo, matTrim);
    flamePitRing.position.set(0, L.deckY + 0.08 * S, 0);
    padGroup.add(flamePitRing);
    flamePitRingGeo.dispose();

    const holdDownGeo = makeRoundedBox(0.42 * S, L.engineH + 0.32 * S, 0.56 * S, 0.06 * S, 1, 2.4);
    for (let hi = 0; hi < 4; hi++) {
        const ang = (hi * Math.PI * 0.5) + Math.PI * 0.25;
        const hx = Math.cos(ang) * (L.rS1 + 0.28 * S);
        const hz = Math.sin(ang) * (L.rS1 + 0.28 * S);
        const arm = makeMesh(`launchpad_holddown_arm_${hi + 1}`, holdDownGeo, matMetal);
        arm.position.set(hx, L.deckY + (L.engineH + 0.20 * S) * 0.5, hz);
        arm.rotation.y = -ang;
        padGroup.add(arm);
        const clampStrut = makeStrutBetween(
            `launchpad_holddown_brace_${hi + 1}`,
            [Math.cos(ang) * (L.rS1 + 0.85 * S), L.deckY + 0.14 * S, Math.sin(ang) * (L.rS1 + 0.85 * S)],
            [Math.cos(ang) * (L.rS1 - 0.05 * S), L.rocketBaseY + 0.22 * S, Math.sin(ang) * (L.rS1 - 0.05 * S)],
            0.11 * S, matNozzle, { embed: 0.05 * S, radialSeg: lodSeg(8, 6), parent: padGroup }
        );
        void clampStrut;
    }
    holdDownGeo.dispose();

    // ---- 2. Saturn V Multi-Stage Rocket Stack ----
    const rocketGroup = makeGroup('saturn_rocket_stack');
    animGroup.add(rocketGroup);

    const segBody = lodSeg(24, 14);
    const segNozzle = lodSeg(14, 10);

    // 5 F-1 Rocket Engine Bells (1 center + 4 outer)
    const f1BellGeo = makeLatheProfile([
        [0, 0.04 * S],
        [L.rNozzle * 0.86, 0.04 * S],
        [L.rNozzle, 0.10 * S],
        [L.rNozzle * 0.90, 0.48 * S],
        [L.rNozzle * 0.66, 0.96 * S],
        [L.rNozzle * 0.46, 1.30 * S],
        [L.rNozzle * 0.54, 1.46 * S],
        [0, 1.46 * S]
    ], segNozzle);
    const f1CollarGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 0.78, 0], [L.rNozzle * 0.82, 0.16 * S], [0, 0.16 * S]
    ], segNozzle);
    const f1GlowGeo = new THREE.CylinderGeometry(L.rNozzle * 0.56, L.rNozzle * 0.72, 0.14 * S, segNozzle);

    const enginePositions = [
        [0, 0, 'center'],
        [L.rS1 * 0.68, L.rS1 * 0.68, 'fl'],
        [-L.rS1 * 0.68, L.rS1 * 0.68, 'fr'],
        [L.rS1 * 0.68, -L.rS1 * 0.68, 'bl'],
        [-L.rS1 * 0.68, -L.rS1 * 0.68, 'br']
    ];
    for (const [ex, ez, tag] of enginePositions) {
        const bell = makeMesh(`saturn_f1_nozzle_${tag}`, f1BellGeo, matNozzle);
        bell.position.set(ex, L.deckY + 0.12 * S, ez);
        rocketGroup.add(bell);

        const collar = makeMesh(`saturn_f1_collar_${tag}`, f1CollarGeo, matMetal);
        collar.position.set(ex, L.deckY + 0.62 * S, ez);
        rocketGroup.add(collar);

        const glow = makeMesh(`saturn_f1_core_${tag}`, f1GlowGeo, matGlow, false);
        glow.position.set(ex, L.deckY + 0.19 * S, ez);
        rocketGroup.add(glow);
    }
    f1BellGeo.dispose(); f1CollarGeo.dispose(); f1GlowGeo.dispose();

    // Stage 1 (S-IC) Thrust Fairings + 4 Swept Delta Fins
    const fairingGeo = makeLatheProfile([
        [0, 0], [0.52 * S, 0], [0.46 * S, 0.92 * S], [0.22 * S, 1.85 * S], [0, 2.05 * S]
    ], lodSeg(12, 8));
    const finPts = [
        [0, 0], [1.42 * S, -0.18 * S], [1.32 * S, 0.42 * S], [0.32 * S, 1.48 * S], [0, 1.56 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.18 * S, 0.03 * S, { cornerRadius: 0.04 * S, bevelSegments: 2 }));

    for (let fi = 0; fi < 4; fi++) {
        const ang = fi * Math.PI * 0.5;
        const fx = Math.cos(ang) * (L.rS1 - 0.08 * S);
        const fz = Math.sin(ang) * (L.rS1 - 0.08 * S);

        const fairing = makeMesh(`saturn_s1_fairing_${fi + 1}`, fairingGeo, matTrim);
        fairing.position.set(fx, L.rocketBaseY - 0.18 * S, fz);
        rocketGroup.add(fairing);

        const fin = makeMesh(`saturn_s1_fin_${fi + 1}`, finGeo, matTrim);
        fin.position.set(Math.cos(ang) * (L.rS1 - 0.16 * S), L.rocketBaseY + 0.08 * S, Math.sin(ang) * (L.rS1 - 0.16 * S));
        fin.rotation.y = -ang;
        rocketGroup.add(fin);
    }
    fairingGeo.dispose(); finGeo.dispose();

    // Stage 1 (S-IC) Main Tank Body
    const yS1Start = L.rocketBaseY - 0.08 * S;
    const s1Geo = makeLatheProfile([
        [0, 0],
        [L.rS1 * 0.96, 0],
        [L.rS1, 0.24 * S],
        [L.rS1, L.hS1 - 0.10 * S],
        [L.rS1 * 0.98, L.hS1],
        [0, L.hS1]
    ], segBody);
    const s1Mesh = markNamedPart(makeMesh('saturn_stage1_s1c', s1Geo, matHull));
    s1Mesh.position.set(0, yS1Start, 0);
    rocketGroup.add(s1Mesh);
    s1Geo.dispose();

    // S-IC Iconic Black Roll-Pattern Bands (stepped +0.022*S outward to prevent Z-fighting)
    const bandLowGeo = makeLatheProfile([
        [0, 0], [L.rS1 + 0.024 * S, 0], [L.rS1 + 0.024 * S, 1.35 * S * L.spireRatio], [0, 1.35 * S * L.spireRatio]
    ], segBody);
    const s1BandLow = makeMesh('saturn_s1_roll_band_low', bandLowGeo, matTrim);
    s1BandLow.position.set(0, yS1Start + 0.36 * S, 0);
    rocketGroup.add(s1BandLow);
    bandLowGeo.dispose();

    const bandMidGeo = makeLatheProfile([
        [0, 0], [L.rS1 + 0.024 * S, 0], [L.rS1 + 0.024 * S, 0.62 * S * L.spireRatio], [0, 0.62 * S * L.spireRatio]
    ], segBody);
    const s1BandTop = makeMesh('saturn_s1_roll_band_top', bandMidGeo, matTrim);
    s1BandTop.position.set(0, yS1Start + L.hS1 - 0.88 * S * L.spireRatio, 0);
    rocketGroup.add(s1BandTop);
    bandMidGeo.dispose();

    // 4 External LOX Tunnel Conduits + Retro-Rocket Pods on S-IC
    const retroGeo = makeRoundedBox(0.24 * S, 0.72 * S, 0.26 * S, 0.05 * S, 1, 2.4);
    for (let ti = 0; ti < 4; ti++) {
        const ang = ti * Math.PI * 0.5 + Math.PI * 0.25;
        const tx = Math.cos(ang) * (L.rS1 + 0.03 * S);
        const tz = Math.sin(ang) * (L.rS1 + 0.03 * S);
        const tunnelGeo = makeTaperedTube(
            [[tx, yS1Start + 0.45 * S, tz], [tx, yS1Start + L.hS1 - 0.35 * S, tz]],
            [0.095 * S, 0.085 * S], 6, 8, { profile: 'd_trim' }
        );
        rocketGroup.add(makeMesh(`saturn_s1_lox_tunnel_${ti + 1}`, tunnelGeo, matMetal));
        tunnelGeo.dispose();

        const retro = makeMesh(`saturn_s1_retro_pod_${ti + 1}`, retroGeo, matTrim);
        retro.position.set(Math.cos(ang) * (L.rS1 + 0.04 * S), yS1Start + L.hS1 - 0.35 * S, Math.sin(ang) * (L.rS1 + 0.04 * S));
        retro.rotation.y = -ang;
        rocketGroup.add(retro);
    }
    retroGeo.dispose();

    // 512px USA Livery Decals on S-IC (+Z front & -Z back)
    const matUsaDecal = makeCanvasDecal('mat_saturn_usa_livery', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2F4F7';
        ctx2d.fillRect(20, 14, w - 40, h - 28);
        ctx2d.fillStyle = '#C84332';
        ctx2d.font = 'bold 112px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('U S A', w * 0.5, h * 0.54, w - 80);
        // Stylized flag badge underneath
        const fx = w * 0.30, fy = h * 0.64, fw = w * 0.40, fh = h * 0.22;
        ctx2d.fillStyle = '#C84332';
        ctx2d.fillRect(fx, fy, fw, fh);
        ctx2d.fillStyle = '#FFFFFF';
        for (let si = 1; si < 6; si += 2) {
            ctx2d.fillRect(fx, fy + (fh / 6) * si, fw, fh / 6);
        }
        ctx2d.fillStyle = '#244A8A';
        ctx2d.fillRect(fx, fy, fw * 0.42, fh * 0.54);
    }, { width: 512, height: 256, transparent: true });

    mountSurfaceDecal('saturn_usa_decal_front', s1Mesh, matUsaDecal, [1.85 * S, 1.05 * S], {
        face: '+z', offsetUV: [0, 0.35 * S], surfaceOffset: 0.018 * S, conformToSurface: 'auto', parent: rocketGroup
    });
    mountSurfaceDecal('saturn_usa_decal_back', s1Mesh, matUsaDecal, [1.85 * S, 1.05 * S], {
        face: '-z', offsetUV: [0, 0.35 * S], surfaceOffset: 0.018 * S, conformToSurface: 'auto', parent: rocketGroup
    });

    // S-IC / S-II Interstage Skirt (Matte Black with Stringer Ribs)
    const yInter1 = yS1Start + L.hS1 - 0.04 * S;
    const inter1Geo = makeLatheProfile([
        [0, 0], [L.rS1 * 1.008, 0], [L.rS2 * 1.008, L.hInter1], [0, L.hInter1]
    ], segBody);
    const inter1Mesh = markNamedPart(makeMesh('saturn_interstage_1', inter1Geo, matTrim));
    inter1Mesh.position.set(0, yInter1, 0);
    rocketGroup.add(inter1Mesh);
    inter1Geo.dispose();

    const ribGeo = makeRoundedBox(0.14 * S, L.hInter1 * 0.86, 0.14 * S, 0.03 * S, 1, 2.3);
    for (let ri = 0; ri < 6; ri++) {
        const ang = (ri / 6) * Math.PI * 2;
        const rib = makeMesh(`saturn_inter1_rib_${ri + 1}`, ribGeo, matNozzle);
        rib.position.set(Math.cos(ang) * (L.rS1 + 0.01 * S), yInter1 + L.hInter1 * 0.5, Math.sin(ang) * (L.rS1 + 0.01 * S));
        rib.rotation.y = -ang;
        rocketGroup.add(rib);
    }
    ribGeo.dispose();

    // Stage 2 (S-II)
    const yS2 = yInter1 + L.hInter1 - 0.04 * S;
    const s2Geo = makeLatheProfile([
        [0, 0], [L.rS2, 0], [L.rS2, L.hS2], [0, L.hS2]
    ], segBody);
    const s2Mesh = markNamedPart(makeMesh('saturn_stage2_s2', s2Geo, matHull));
    s2Mesh.position.set(0, yS2, 0);
    rocketGroup.add(s2Mesh);
    s2Geo.dispose();

    const s2BandGeo = makeLatheProfile([
        [0, 0], [L.rS2 + 0.022 * S, 0], [L.rS2 + 0.022 * S, 0.58 * S * L.spireRatio], [0, 0.58 * S * L.spireRatio]
    ], segBody);
    const s2Band = makeMesh('saturn_s2_upper_band', s2BandGeo, matTrim);
    s2Band.position.set(0, yS2 + L.hS2 - 0.72 * S * L.spireRatio, 0);
    rocketGroup.add(s2Band);
    s2BandGeo.dispose();

    // S-II / S-IVB Tapered Interstage Frustum
    const yTaper = yS2 + L.hS2 - 0.04 * S;
    const taperGeo = makeLatheProfile([
        [0, 0], [L.rS2 * 1.005, 0], [L.rS3 * 1.008, L.hTaper], [0, L.hTaper]
    ], segBody);
    const taperMesh = markNamedPart(makeMesh('saturn_interstage_taper', taperGeo, matTrim));
    taperMesh.position.set(0, yTaper, 0);
    rocketGroup.add(taperMesh);
    taperGeo.dispose();

    // Stage 3 (S-IVB) + Instrument Unit Ring
    const yS3 = yTaper + L.hTaper - 0.04 * S;
    const s3Geo = makeLatheProfile([
        [0, 0], [L.rS3, 0], [L.rS3, L.hS3], [0, L.hS3]
    ], segBody);
    const s3Mesh = markNamedPart(makeMesh('saturn_stage3_s4b', s3Geo, matHull));
    s3Mesh.position.set(0, yS3, 0);
    rocketGroup.add(s3Mesh);
    s3Geo.dispose();

    const iuGeo = makeLatheProfile([
        [0, 0], [L.rS3 + 0.022 * S, 0], [L.rS3 + 0.022 * S, 0.44 * S * L.spireRatio], [0, 0.44 * S * L.spireRatio]
    ], segBody);
    const iuRing = makeMesh('saturn_instrument_unit', iuGeo, matTrim);
    iuRing.position.set(0, yS3 + L.hS3 - 0.46 * S * L.spireRatio, 0);
    rocketGroup.add(iuRing);
    iuGeo.dispose();

    // Spacecraft-Lunar Module Adapter (SLA) Taper
    const ySLA = yS3 + L.hS3 - 0.04 * S;
    const slaGeo = makeLatheProfile([
        [0, 0], [L.rS3, 0], [L.rCSM * 1.04, L.hSLA], [0, L.hSLA]
    ], segBody);
    const slaMesh = markNamedPart(makeMesh('saturn_sla_adapter', slaGeo, matHull));
    slaMesh.position.set(0, ySLA, 0);
    rocketGroup.add(slaMesh);
    slaGeo.dispose();

    // Apollo Service Module (SM) + 4 RCS Quad Thrusters
    const ySM = ySLA + L.hSLA - 0.04 * S;
    const smGeo = makeLatheProfile([
        [0, 0], [L.rCSM, 0], [L.rCSM, L.hSM], [0, L.hSM]
    ], segBody);
    const smMesh = markNamedPart(makeMesh('saturn_service_module', smGeo, matMetal));
    smMesh.position.set(0, ySM, 0);
    rocketGroup.add(smMesh);
    smGeo.dispose();

    const rcsGeo = makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 1, 2.3);
    for (let qi = 0; qi < 4; qi++) {
        const ang = qi * Math.PI * 0.5 + Math.PI * 0.25;
        const rcs = makeMesh(`saturn_sm_rcs_quad_${qi + 1}`, rcsGeo, matNozzle);
        rcs.position.set(Math.cos(ang) * (L.rCSM + 0.04 * S), ySM + L.hSM * 0.58, Math.sin(ang) * (L.rCSM + 0.04 * S));
        rcs.rotation.y = -ang;
        rocketGroup.add(rcs);
    }
    rcsGeo.dispose();

    // Apollo Command Module (CM) Capsule + Viewport
    const yCM = ySM + L.hSM - 0.04 * S;
    const cmGeo = makeLatheProfile([
        [0, 0],
        [L.rCSM * 1.02, 0],
        [L.rCSM * 0.96, 0.14 * S],
        [L.rCSM * 0.36, L.hCM],
        [0, L.hCM]
    ], segBody);
    const cmMesh = markNamedPart(makeMesh('saturn_command_module', cmGeo, matHull));
    cmMesh.position.set(0, yCM, 0);
    rocketGroup.add(cmMesh);
    cmGeo.dispose();

    const cmWindow = makeMesh('saturn_cm_viewport', makeRoundedBox(0.22 * S, 0.16 * S, 0.12 * S, 0.03 * S, 1, 2.3), matGlass);
    cmWindow.position.set(0, yCM + L.hCM * 0.44, L.rCSM * 0.66);
    cmWindow.rotation.x = -0.52;
    rocketGroup.add(cmWindow);

    // Launch Escape System (LES) Lattice + Solid Booster Needle + Aviation Beacon
    const yLES = yCM + L.hCM - 0.05 * S;
    const lesCollarY = yLES + L.hLES * 0.34;
    for (let li = 0; li < 4; li++) {
        const ang = li * Math.PI * 0.5 + Math.PI * 0.25;
        makeStrutBetween(
            `saturn_les_truss_${li + 1}`,
            [Math.cos(ang) * (L.rCSM * 0.38), yCM + L.hCM * 0.78, Math.sin(ang) * (L.rCSM * 0.38)],
            [Math.cos(ang) * (0.14 * S), lesCollarY + 0.06 * S, Math.sin(ang) * (0.14 * S)],
            0.038 * S, matMetal, { embed: 0.03 * S, radialSeg: 6, parent: rocketGroup }
        );
    }

    const lesBoosterGeo = makeLatheProfile([
        [0, 0],
        [0.19 * S, 0],
        [0.17 * S, L.hLES * 0.52],
        [0.11 * S, L.hLES * 0.72],
        [0.04 * S, L.hLES * 0.78],
        [0, L.hLES * 0.80]
    ], lodSeg(12, 8));
    const lesBooster = markNamedPart(makeMesh('saturn_les_escape_tower', lesBoosterGeo, matHull));
    lesBooster.position.set(0, lesCollarY, 0);
    rocketGroup.add(lesBooster);
    lesBoosterGeo.dispose();

    const apexY = lesCollarY + L.hLES * 0.80;
    const apexBeacon = makeMesh('saturn_apex_beacon', new THREE.SphereGeometry(0.14 * S, 8, 6), matGlow, false);
    apexBeacon.position.set(0, apexY + 0.08 * S, 0);
    rocketGroup.add(apexBeacon);

    // ---- 3. Asymmetric Umbilical Launch Tower (Complex 39A Hero Asymmetry) ----
    let towerGroup = null;
    if (hasLaunchTower) {
        towerGroup = makeGroup('launchpad_umbilical_tower');
        animGroup.add(towerGroup);

        const tHalfW = L.towerW * 0.5;
        const tHalfD = L.towerD * 0.5;
        const tBaseY = L.deckY;
        const tTopY = tBaseY + L.towerH;

        // 4 Main Vertical Lattice Columns
        const colGeo = makeRoundedBox(0.24 * S, L.towerH + 0.16 * S, 0.24 * S, 0.04 * S, 1, 2.3);
        for (const [cx, cz, ctag] of [[-1, -1, 'bl'], [1, -1, 'br'], [-1, 1, 'fl'], [1, 1, 'fr']]) {
            const col = makeMesh(`tower_column_${ctag}`, colGeo, matTower);
            col.position.set(L.towerX + cx * tHalfW, tBaseY + L.towerH * 0.5, L.towerZ + cz * tHalfD);
            towerGroup.add(col);
        }
        colGeo.dispose();

        // 6 Horizontal Service Decks + Diagonal X-Bracing Bays
        const bayCount = 6;
        const bayH = L.towerH / bayCount;
        const deckGeo = makeRoundedBox(L.towerW + 0.28 * S, 0.18 * S, L.towerD + 0.28 * S, 0.04 * S, 1, 2.3);
        for (let bi = 1; bi <= bayCount; bi++) {
            const yDeck = tBaseY + bi * bayH;
            const deck = makeMesh(`tower_deck_${bi}`, deckGeo, matTower);
            deck.position.set(L.towerX, yDeck, L.towerZ);
            towerGroup.add(deck);

            const yBot = yDeck - bayH + 0.08 * S;
            const yTop = yDeck - 0.08 * S;
            const diagSide = (bi % 2 === 0) ? 1 : -1;
            makeStrutBetween(
                `tower_brace_f_${bi}`,
                [L.towerX - diagSide * tHalfW, yBot, L.towerZ + tHalfD],
                [L.towerX + diagSide * tHalfW, yTop, L.towerZ + tHalfD],
                0.065 * S, matTower, { embed: 0.04 * S, radialSeg: 6, parent: towerGroup }
            );
            makeStrutBetween(
                `tower_brace_b_${bi}`,
                [L.towerX + diagSide * tHalfW, yBot, L.towerZ - tHalfD],
                [L.towerX - diagSide * tHalfW, yTop, L.towerZ - tHalfD],
                0.065 * S, matTower, { embed: 0.04 * S, radialSeg: 6, parent: towerGroup }
            );
            makeStrutBetween(
                `tower_brace_w_${bi}`,
                [L.towerX - tHalfW, yBot, L.towerZ - diagSide * tHalfD],
                [L.towerX - tHalfW, yTop, L.towerZ + diagSide * tHalfD],
                0.065 * S, matTower, { embed: 0.04 * S, radialSeg: 6, parent: towerGroup }
            );
        }
        deckGeo.dispose();

        // 4 Umbilical Swing Arms Connecting Tower to S-IC, S-II, S-IVB & Apollo CSM White Room
        const armSpecs = [
            { y: yInter1 + L.hInter1 * 0.45, targetR: L.rS1, name: 'swing_arm_s1c' },
            { y: yTaper + L.hTaper * 0.35, targetR: L.rS2 * 0.88, name: 'swing_arm_s2' },
            { y: ySLA + L.hSLA * 0.30, targetR: L.rS3 * 0.85, name: 'swing_arm_s4b' },
            { y: yCM + L.hCM * 0.25, targetR: L.rCSM * 0.92, name: 'swing_arm_csm_whiteroom' }
        ];
        for (const arm of armSpecs) {
            const xStart = L.towerX + tHalfW - 0.08 * S;
            const xEnd = -arm.targetR + 0.08 * S;
            const armLen = Math.max(0.6 * S, xEnd - xStart);
            const armMesh = markNamedPart(makeMesh(
                arm.name,
                makeRoundedBox(armLen, 0.32 * S, 0.44 * S, 0.04 * S, 1, 2.3),
                arm.name.includes('whiteroom') ? matHull : matMetal
            ));
            armMesh.position.set(xStart + armLen * 0.5, arm.y, L.towerZ * 0.35);
            towerGroup.add(armMesh);
        }

        // Top Hammerhead Gantry Crane + Counterweight + Aviation Beacon
        const craneBeam = markNamedPart(makeMesh('tower_hammerhead_crane', makeRoundedBox(4.2 * S, 0.42 * S, 0.62 * S, 0.06 * S, 1, 2.4), matTower));
        craneBeam.position.set(L.towerX + 0.45 * S, tTopY + 0.36 * S, L.towerZ);
        towerGroup.add(craneBeam);

        const counterweight = makeMesh('tower_crane_counterweight', makeRoundedBox(0.85 * S, 0.72 * S, 0.82 * S, 0.06 * S, 1, 2.4), matTrim);
        counterweight.position.set(L.towerX - 1.35 * S, tTopY + 0.34 * S, L.towerZ);
        towerGroup.add(counterweight);

        const towerBeacon = makeMesh('tower_aviation_beacon', new THREE.SphereGeometry(0.22 * S, 8, 6), matGlow, false);
        towerBeacon.position.set(L.towerX, tTopY + 0.82 * S, L.towerZ);
        towerGroup.add(towerBeacon);
    }

    // ---- 4. Perimeter Launchpad Floodlights ----
    if (hasFloodlights) {
        const pylonGeo = makeRoundedBox(0.46 * S, 1.05 * S, 0.46 * S, 0.06 * S, 1, 2.4);
        const headGeo = makeRoundedBox(0.58 * S, 0.36 * S, 0.32 * S, 0.05 * S, 1, 2.3);
        const lensGeo = makeRoundedBox(0.44 * S, 0.24 * S, 0.08 * S, 0.02 * S, 1, 2.2);
        const floodSpots = [[0.78, 0.78], [0.78, -0.78], [-0.78, 0.78], [-0.78, -0.78]];
        for (const [fx, fz] of floodSpots) {
            const pylon = makeMesh(`launchpad_flood_pylon_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, pylonGeo, matNozzle);
            placeOnPlinth(pylon, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.06 * S });
            padGroup.add(pylon);

            const head = makeMesh(`launchpad_flood_head_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, headGeo, matMetal);
            head.position.set(pylon.position.x, pylon.position.y + 0.62 * S, pylon.position.z);
            head.lookAt(0, L.rocketBaseY + L.hS1 * 0.45, 0);
            padGroup.add(head);

            const lens = makeMesh(`launchpad_flood_lens_${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`, lensGeo, matGlow, false);
            lens.position.set(0, 0, 0.16 * S);
            head.add(lens);
        }
        pylonGeo.dispose(); headGeo.dispose(); lensGeo.dispose();
    }

    // ---- 5. Standard Landmark Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [3.25 * S, L.plinthBaseH, L.plinthD * 0.5 + 0.45 * S], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, apexY + 0.35 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('thruster_fx', animGroup, [0, L.deckY + 0.15 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(padGroup, { name: 'col_launchpad_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rocketGroup, { name: 'col_saturn_rocket', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (towerGroup) {
        addAutoCollider(towerGroup, { name: 'col_umbilical_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}