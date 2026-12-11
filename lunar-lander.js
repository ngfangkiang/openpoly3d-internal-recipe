// Asset: lunar_lander | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'lunar_lander',
    name: 'Lunar Lander',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'deployable_hatch'],
    sceneTags: ['space', 'lunar', 'lander', 'apollo', 'spacecraft', 'moon', 'scifi', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apollo_gold', options: ['apollo_gold', 'artemis_white', 'orbital_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasSolarWing: { type: 'boolean', group: 'structure', default: true },
        hatchOpen: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Apollo Gold Lander',
            values: { colorway: 'apollo_gold', accentColor: '', legSpan: 1.0, hasSolarWing: true, hatchOpen: 0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Orbital Pod',
            values: { colorway: 'orbital_slate', accentColor: '', legSpan: 0.85, hasSolarWing: false, hatchOpen: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Artemis Survey Lander',
            values: { colorway: 'artemis_white', accentColor: '', legSpan: 1.15, hasSolarWing: true, hatchOpen: 0.5, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Lunar Night Ops',
            values: { colorway: 'apollo_gold', accentColor: '#00E5FF', legSpan: 1.05, hasSolarWing: true, hatchOpen: 0.8, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Ascent Spec',
            values: { colorway: 'artemis_white', accentColor: '#FF9E2C', legSpan: 1.10, hasSolarWing: false, hatchOpen: 0.3, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['lunar_rover_buggy', 'orbital_relay_satellite', 'eva_astronaut_suit', 'lunar_habitat_dome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeGroup, makeOffsetGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apollo_gold', 'artemis_white', 'orbital_slate'], 'apollo_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpan = clamp(options.legSpan, 0.85, 1.18, 1.0);
    const hasSolarWing = options.hasSolarWing !== undefined ? Boolean(options.hasSolarWing) : true;
    const hatchOpen = clamp(options.hatchOpen, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpan, hasSolarWing, hatchOpen, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        apollo_gold: {
            foil: '#D4A24C', hull: '#E8ECEF', trim: '#3A414A',
            strut: '#B8C4D0', pad: '#252932', glass: '#6CC4E8', glow: '#FF9E2C'
        },
        artemis_white: {
            foil: '#C8A858', hull: '#F2F5F8', trim: '#2E3542',
            strut: '#C2CDD8', pad: '#232830', glass: '#7BD3F5', glow: '#00E5FF'
        },
        orbital_slate: {
            foil: '#B88438', hull: '#687382', trim: '#2B313B',
            strut: '#9BA8B6', pad: '#1E222A', glass: '#58B4DC', glow: '#FF5A36'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.apollo_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        legSpan,
        descentY: 1.32 * S,
        descentH: 0.92 * S,
        rDescent: 1.08 * S,
        footSpread: 1.98 * S * legSpan,
        rPad: 0.30 * S,
        padH: 0.08 * S,
        rNozzleTop: 0.19 * S,
        rNozzleBot: 0.40 * S,
        nozzleH: 0.56 * S,
        ascentBaseY: 1.84 * S,
        ascentW: 1.54 * S,
        ascentH: 1.28 * S,
        ascentD: 1.46 * S,
        rDock: 0.34 * S,
        rDish: 0.42 * S,
        rTank: 0.24 * S
    });

    const matFoil = makeMat('mat_lander_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'cloth_fold', normalScale: 0.85
    });
    const matHull = makeMat('mat_lander_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.45
    });
    const matTrim = makeMat('mat_lander_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.44, hdrMetalness: 0.78,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.35
    });
    const matStrut = makeMat('mat_lander_strut', 'metal_hardware', {
        color: pal.strut, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorMetal = makeMat('mat_lander_rotor_metal', 'metal_hardware', {
        color: pal.strut, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matRotorTrim = makeMat('mat_lander_rotor_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.78,
        aoAxis: 'radial_y'
    });
    const matPad = makeMat('mat_lander_pad', 'stone_mineral', {
        color: pal.pad, roughness: 0.88, metalness: 0.04,
        microTexture: true, microKind: 'rubber', normalScale: 0.50
    });
    const matGlass = makeMat('mat_lander_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.24,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_lander_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matThrusterCore = makeMat('mat_lander_thruster_core', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matHullDecal = makeCanvasDecal('mat_lander_hull_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1D232E';
        ctx2d.fillRect(16, 18, w - 32, h - 36);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(24, 26, w - 48, h - 52);
        ctx2d.fillStyle = '#E8ECEF';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LM-07', w * 0.5, h * 0.40, w - 96);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('LUNAR SURVEY', w * 0.5, h * 0.72, w - 96);
    }, { width: 512, height: 256, roughness: 0.40, metalness: 0.10 });

    const matHazardDecal = makeCanvasDecal('mat_lander_hazard_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E222B';
        ctx2d.fillRect(12, 16, w - 24, h - 32);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, h - 16);
            ctx2d.lineTo(i * 64 + 30, h - 16);
            ctx2d.lineTo(i * 64 + 58, h - 56);
            ctx2d.lineTo(i * 64 + 28, h - 56);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DESCENT STAGE', w * 0.5, h * 0.36, w - 64);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.08 });

    const matDockDial = makeCanvasDecal('mat_lander_dock_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14); ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.moveTo(w * 0.14, h * 0.5); ctx2d.lineTo(w * 0.86, h * 0.5);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8ECEF';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DOCK', w * 0.5, h * 0.32, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const matSolarCell = makeCanvasDecal('mat_lander_solar_cells', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#14284B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#6FA6D8';
        ctx2d.lineWidth = 3;
        for (let r = 1; r < 8; r++) {
            const yy = (h / 8) * r;
            ctx2d.beginPath(); ctx2d.moveTo(0, yy); ctx2d.lineTo(w, yy); ctx2d.stroke();
        }
        for (let c = 1; c < 4; c++) {
            const xx = (w / 4) * c;
            ctx2d.beginPath(); ctx2d.moveTo(xx, 0); ctx2d.lineTo(xx, h); ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C8D8E8';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 256, height: 512, transparent: false, roughness: 0.16, metalness: 0.38 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apollo_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lander_foil) matByName.mat_lander_foil.color.set(p.foil);
        if (matByName.mat_lander_hull) matByName.mat_lander_hull.color.set(p.hull);
        if (matByName.mat_lander_trim) matByName.mat_lander_trim.color.set(p.trim);
        if (matByName.mat_lander_strut) matByName.mat_lander_strut.color.set(p.strut);
        if (matByName.mat_lander_rotor_metal) matByName.mat_lander_rotor_metal.color.set(p.strut);
        if (matByName.mat_lander_rotor_trim) matByName.mat_lander_rotor_trim.color.set(p.trim);
        if (matByName.mat_lander_pad) matByName.mat_lander_pad.color.set(p.pad);
        if (matByName.mat_lander_glass) matByName.mat_lander_glass.color.set(p.glass);
        if (matByName.mat_lander_glow) {
            matByName.mat_lander_glow.color.set(g);
            setDayEmissive(matByName.mat_lander_glow, g, 0.28);
            setNightEmissive(matByName.mat_lander_glow, g, 1.65);
        }
        if (matByName.mat_lander_thruster_core) {
            matByName.mat_lander_thruster_core.color.set(g);
            setDayEmissive(matByName.mat_lander_thruster_core, g, 0.18);
            setNightEmissive(matByName.mat_lander_thruster_core, g, 1.35);
        }
    });

    // --- 1. OCTAGONAL DESCENT STAGE ---
    const descentGroup = makeGroup('descent_stage_group');
    animGroup.add(descentGroup);

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(a) * L.rDescent, Math.sin(a) * L.rDescent]);
    }
    const descentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.descentH, 0.035 * S, { axis: 'y', bevelSegments: 2 }));
    const descentBody = markNamedPart(makeMesh('descent_stage_body', descentGeo, matFoil));
    descentBody.position.set(0, L.descentY, 0);
    descentGroup.add(descentBody);
    descentGeo.dispose();

    const deckPts = octPts.map(([px, pz]) => [px * 0.94, pz * 0.94]);
    const deckGeo = makeBeveledExtrude(deckPts, 0.08 * S, 0.015 * S, { axis: 'y', bevelSegments: 2 });
    const deckCap = markNamedPart(makeMesh('descent_top_deck', deckGeo, matTrim));
    deckCap.position.set(0, L.descentY + L.descentH * 0.5 + 0.03 * S, 0);
    descentGroup.add(deckCap);
    deckGeo.dispose();

    const bellyGeo = makeBeveledExtrude(deckPts, 0.07 * S, 0.014 * S, { axis: 'y', bevelSegments: 1 });
    const bellyPlate = makeMesh('descent_belly_shield', bellyGeo, matTrim);
    bellyPlate.position.set(0, L.descentY - L.descentH * 0.5 - 0.025 * S, 0);
    descentGroup.add(bellyPlate);
    bellyGeo.dispose();

    const bayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.58 * S, 0.14 * S, 0.024 * S, 2, 2.5));
    const bayAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    const bayNames = ['fl', 'bl', 'br', 'fr'];
    const bayDist = L.rDescent * 0.90;
    for (let i = 0; i < 4; i++) {
        const ang = bayAngles[i];
        const bay = makeMesh(`descent_thermal_bay_${bayNames[i]}`, bayGeo, i % 2 === 0 ? matTrim : matFoil);
        bay.position.set(Math.sin(ang) * bayDist, L.descentY, Math.cos(ang) * bayDist);
        bay.rotation.y = ang;
        descentGroup.add(bay);
    }
    bayGeo.dispose();

    const sidePlateGeo = makeRoundedBox(0.64 * S, 0.42 * S, 0.06 * S, 0.014 * S, 2, 2.5);
    const sidePlateL = makeMesh('descent_livery_plate_l', sidePlateGeo, matTrim);
    sidePlateL.position.set(L.rDescent * 0.93, L.descentY, 0);
    sidePlateL.rotation.y = Math.PI * 0.5;
    descentGroup.add(sidePlateL);
    sidePlateGeo.dispose();
    mountSurfaceDecal('descent_hazard_decal_l', sidePlateL, matHazardDecal, [0.56 * S, 0.30 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: descentGroup
    });

    // --- 2. MAIN DESCENT ENGINE BELL ---
    const nozzleYTop = L.descentY - L.descentH * 0.5 + 0.04 * S;
    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzleTop, 0],
        [L.rNozzleTop * 0.86, -0.10 * S],
        [L.rNozzleBot * 0.72, -0.32 * S],
        [L.rNozzleBot, -L.nozzleH],
        [L.rNozzleBot * 0.92, -L.nozzleH],
        [L.rNozzleTop * 0.70, -0.14 * S],
        [0, -0.14 * S]
    ], 20);
    const engineNozzle = markNamedPart(makeMesh('descent_engine_nozzle', nozzleGeo, matTrim));
    engineNozzle.position.set(0, nozzleYTop, 0);
    descentGroup.add(engineNozzle);
    nozzleGeo.dispose();

    const thrusterCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzleTop * 0.78, 0],
        [L.rNozzleBot * 0.62, -0.22 * S],
        [0, -0.26 * S]
    ], 14);
    const thrusterCore = makeMesh('descent_thruster_core', thrusterCoreGeo, matThrusterCore, false);
    thrusterCore.position.set(0, nozzleYTop - 0.14 * S, 0);
    descentGroup.add(thrusterCore);
    thrusterCoreGeo.dispose();

    // --- 3. FOUR CARDINAL LANDING LEGS, FOOT PADS & FRONT EVA LADDER ---
    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rPad * 0.88, 0],
        [L.rPad, L.padH * 0.45],
        [L.rPad * 0.86, L.padH],
        [L.rPad * 0.24, L.padH * 1.15],
        [0, L.padH * 1.15]
    ], 16);
    const padRimGeo = makeLatheProfile([
        [0, 0],
        [L.rPad * 0.94, 0],
        [L.rPad * 0.94, 0.025 * S],
        [0, 0.025 * S]
    ], 16);
    const collarGeo = makeLatheProfile([
        [0, -0.06 * S], [0.062 * S, -0.06 * S], [0.062 * S, 0.06 * S], [0, 0.06 * S]
    ], 10);
    const legDirs = [
        { tag: 'f', dx: 0, dz: 1, ang: 0 },
        { tag: 'b', dx: 0, dz: -1, ang: Math.PI },
        { tag: 'l', dx: 1, dz: 0, ang: Math.PI * 0.5 },
        { tag: 'r', dx: -1, dz: 0, ang: -Math.PI * 0.5 }
    ];

    for (const ld of legDirs) {
        const footPos = [ld.dx * L.footSpread, L.padH * 0.95, ld.dz * L.footSpread];
        const padMesh = markNamedPart(makeMesh(`landing_pad_${ld.tag}`, padGeo, matFoil));
        padMesh.position.set(ld.dx * L.footSpread, 0, ld.dz * L.footSpread);
        descentGroup.add(padMesh);

        const padSole = makeMesh(`landing_pad_sole_${ld.tag}`, padRimGeo, matPad);
        padSole.position.set(ld.dx * L.footSpread, 0.002 * S, ld.dz * L.footSpread);
        descentGroup.add(padSole);

        const outriggerRoot = [ld.dx * (L.rDescent * 0.92), L.descentY + L.descentH * 0.34, ld.dz * (L.rDescent * 0.92)];
        const outriggerTip = [ld.dx * (L.rDescent * 1.24), L.descentY + L.descentH * 0.24, ld.dz * (L.rDescent * 1.24)];
        const midStrut = [
            outriggerTip[0] + (footPos[0] - outriggerTip[0]) * 0.46,
            outriggerTip[1] + (footPos[1] - outriggerTip[1]) * 0.46,
            outriggerTip[2] + (footPos[2] - outriggerTip[2]) * 0.46
        ];

        const outriggerBracket = makeMesh(`leg_outrigger_${ld.tag}`, makeRoundedBox(0.18 * S, 0.16 * S, 0.34 * S, 0.025 * S, 2, 2.5), matTrim);
        outriggerBracket.position.set(
            (outriggerRoot[0] + outriggerTip[0]) * 0.5,
            (outriggerRoot[1] + outriggerTip[1]) * 0.5,
            (outriggerRoot[2] + outriggerTip[2]) * 0.5
        );
        outriggerBracket.rotation.y = ld.ang;
        descentGroup.add(outriggerBracket);

        makeStrutBetween(`leg_primary_strut_${ld.tag}`, outriggerTip, footPos, [0.044 * S, 0.036 * S], matStrut, { embed: 0.03 * S, radialSeg: 10, parent: descentGroup });

        const perpX = -ld.dz;
        const perpZ = ld.dx;
        const lowA = [ld.dx * (L.rDescent * 0.84) + perpX * 0.34 * S, L.descentY - L.descentH * 0.36, ld.dz * (L.rDescent * 0.84) + perpZ * 0.34 * S];
        const lowB = [ld.dx * (L.rDescent * 0.84) - perpX * 0.34 * S, L.descentY - L.descentH * 0.36, ld.dz * (L.rDescent * 0.84) - perpZ * 0.34 * S];
        makeStrutBetween(`leg_drag_strut_a_${ld.tag}`, lowA, midStrut, 0.026 * S, matStrut, { embed: 0.028 * S, radialSeg: 8, parent: descentGroup });
        makeStrutBetween(`leg_drag_strut_b_${ld.tag}`, lowB, midStrut, 0.026 * S, matStrut, { embed: 0.028 * S, radialSeg: 8, parent: descentGroup });

        const collar = makeMesh(`leg_shock_collar_${ld.tag}`, collarGeo, matFoil);
        collar.position.set(midStrut[0], midStrut[1], midStrut[2]);
        descentGroup.add(collar);

        if (ld.tag === 'l' || ld.tag === 'r') {
            const probeTop = [ld.dx * (L.footSpread + L.rPad * 0.72), L.padH * 0.65, ld.dz * (L.footSpread + L.rPad * 0.72)];
            const probeTip = [ld.dx * (L.footSpread + L.rPad * 0.92), 0.01 * S, ld.dz * (L.footSpread + L.rPad * 0.92)];
            makeStrutBetween(`landing_probe_${ld.tag}`, probeTop, probeTip, 0.010 * S, matStrut, { embed: 0.01 * S, radialSeg: 6, parent: descentGroup });
        }
    }
    padGeo.dispose();
    padRimGeo.dispose();
    collarGeo.dispose();

    // Front EVA Porch & Ladder along +Z leg
    const porchY = L.descentY + L.descentH * 0.52;
    const porchMesh = markNamedPart(makeMesh('eva_egress_porch', makeRoundedBox(0.70 * S, 0.07 * S, 0.42 * S, 0.016 * S, 2, 2.5), matTrim));
    porchMesh.position.set(0, porchY, L.rDescent * 1.06);
    descentGroup.add(porchMesh);

    for (const sx of [-1, 1]) {
        const railTop = [sx * 0.14 * S, porchY - 0.02 * S, L.rDescent * 1.24];
        const railBot = [sx * 0.14 * S, 0.42 * S, L.footSpread * 0.86];
        makeStrutBetween(`eva_ladder_rail_${sx > 0 ? 'l' : 'r'}`, railTop, railBot, 0.015 * S, matStrut, { embed: 0.02 * S, radialSeg: 8, parent: descentGroup });
        makeStrutBetween(`eva_porch_brace_${sx > 0 ? 'l' : 'r'}`, [sx * 0.28 * S, porchY - 0.02 * S, L.rDescent * 1.18], [sx * 0.30 * S, L.descentY + 0.08 * S, L.rDescent * 0.92], 0.016 * S, matStrut, { embed: 0.02 * S, radialSeg: 8, parent: descentGroup });
    }
    for (let r = 0; r < 6; r++) {
        const t = (r + 0.5) / 6;
        const ry = porchY - 0.04 * S + (0.44 * S - (porchY - 0.04 * S)) * t;
        const rz = L.rDescent * 1.24 + (L.footSpread * 0.86 - L.rDescent * 1.24) * t;
        makeStrutBetween(`eva_ladder_rung_${r + 1}`, [-0.14 * S, ry, rz], [0.14 * S, ry, rz], 0.012 * S, matStrut, { embed: 0.015 * S, radialSeg: 6, parent: descentGroup });
    }

    // --- 4. INTERSTAGE COLLAR & ASCENT STAGE CABIN ---
    const ascentGroup = makeGroup('ascent_stage_group');
    animGroup.add(ascentGroup);

    const collarRingGeo = makeLatheProfile([
        [0, 0],
        [L.rDescent * 0.72, 0],
        [L.rDescent * 0.68, 0.14 * S],
        [0, 0.14 * S]
    ], 16);
    const interstage = markNamedPart(makeMesh('interstage_collar', collarRingGeo, matTrim));
    interstage.position.set(0, L.descentY + L.descentH * 0.5 + 0.04 * S, 0);
    ascentGroup.add(interstage);
    collarRingGeo.dispose();

    const cabinCenterY = L.ascentBaseY + L.ascentH * 0.5;
    const cabinMain = markNamedPart(makeMesh(
        'ascent_cabin_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.ascentW, L.ascentH, L.ascentD, 0.12 * S, 2, 2.35, 0.92)),
        matHull
    ));
    cabinMain.position.set(0, cabinCenterY, 0.04 * S);
    ascentGroup.add(cabinMain);

    // Asymmetric side cheeks (oxidizer dome pod on +X, chamfered fuel tank pod on -X)
    const cheekGeoL = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.88 * S, 0.92 * S, 0.09 * S, 2, 2.4));
    const cheekL = markNamedPart(makeMesh('ascent_cheek_pod_l', cheekGeoL, matHull));
    cheekL.position.set(L.ascentW * 0.50, cabinCenterY - 0.04 * S, -0.02 * S);
    ascentGroup.add(cheekL);
    cheekGeoL.dispose();

    const cheekGeoR = bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.82 * S, 0.96 * S, 0.12 * S, 2, 2.25));
    const cheekR = markNamedPart(makeMesh('ascent_cheek_pod_r', cheekGeoR, matFoil));
    cheekR.position.set(-L.ascentW * 0.52, cabinCenterY - 0.06 * S, -0.06 * S);
    ascentGroup.add(cheekR);
    cheekGeoR.dispose();

    // Forward brow & twin canted triangular cockpit windows
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.24 * S, 0.34 * S, 0.04 * S, 2, 2.5));
    const frontBrow = makeMesh('ascent_front_brow', browGeo, matTrim);
    frontBrow.position.set(0, L.ascentBaseY + L.ascentH - 0.16 * S, L.ascentD * 0.44);
    ascentGroup.add(frontBrow);
    browGeo.dispose();

    const winFramePts = [[-0.22 * S, -0.15 * S], [0.22 * S, -0.15 * S], [0.16 * S, 0.16 * S], [-0.14 * S, 0.16 * S]];
    const winGlassPts = [[-0.17 * S, -0.11 * S], [0.17 * S, -0.11 * S], [0.12 * S, 0.12 * S], [-0.10 * S, 0.12 * S]];
    const winFrameGeo = makeBeveledExtrude(winFramePts, 0.10 * S, 0.015 * S, { axis: 'z', bevelSegments: 2 });
    const winGlassGeo = makeBeveledExtrude(winGlassPts, 0.03 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 });
    const winBackGeo = makeBeveledExtrude(winGlassPts, 0.02 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * 0.34 * S;
        const wy = cabinCenterY + 0.22 * S;
        const wz = L.ascentD * 0.50;
        const wGroup = makeGroup(`cockpit_window_${tag}`);
        wGroup.position.set(wx, wy, wz);
        wGroup.rotation.set(-0.14, sgn * 0.18, 0);
        wGroup.add(makeMesh(`cockpit_win_frame_${tag}`, winFrameGeo, matTrim));
        const backMesh = makeMesh(`cockpit_win_backing_${tag}`, winBackGeo, matThrusterCore, false);
        backMesh.position.z = 0.024 * S;
        const glassMesh = makeMesh(`cockpit_win_glass_${tag}`, winGlassGeo, matGlass, false);
        glassMesh.position.z = 0.048 * S;
        wGroup.add(backMesh, glassMesh);
        ascentGroup.add(wGroup);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winBackGeo.dispose();

    // Front insignia decal between/above hatch
    mountSurfaceDecal('ascent_front_insignia', frontBrow, matHullDecal, [0.58 * S, 0.20 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: ascentGroup
    });

    // --- 5. RECESSED AIRLOCK ALCOVE & ARTICULATED EVA HATCH ---
    const hatchW = 0.56 * S;
    const hatchH = 0.58 * S;
    const hatchY = L.ascentBaseY + 0.34 * S;
    const hatchZ = L.ascentD * 0.49;

    const alcoveGeo = makeRecessedPanel(hatchW + 0.10 * S, hatchH + 0.10 * S, 0.22 * S, 0.055 * S, 0.16 * S, 0.015 * S, { upAxis: '+z' });
    const airlockAlcove = markNamedPart(makeMesh('eva_airlock_alcove', alcoveGeo, matTrim));
    airlockAlcove.position.set(0, hatchY, hatchZ);
    ascentGroup.add(airlockAlcove);
    alcoveGeo.dispose();

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', ascentGroup, [hatchW * 0.5, hatchY, hatchZ + 0.115 * S], {
        role: 'airlock_hatch', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-110, 0] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_offset', { rot: [0, -hatchOpen * 1.15, 0] });

    const hatchDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, 0.06 * S, 0.020 * S, 2, 2.5));
    const hatchDoor = markNamedPart(makeMesh('eva_hatch_door', hatchDoorGeo, matHull));
    hatchDoor.position.set(-hatchW * 0.5, 0, 0.03 * S);
    hatchOffset.add(hatchDoor);
    hatchDoorGeo.dispose();

    const hatchHandle = makeMesh('eva_hatch_handle', makeRoundedBox(0.14 * S, 0.036 * S, 0.045 * S, 0.010 * S, 1, 2.5), matStrut);
    hatchHandle.position.set(-hatchW * 0.80, 0.02 * S, 0.075 * S);
    hatchOffset.add(hatchHandle);

    const hatchPortGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.028 * S], [0, 0.028 * S]], 14);
    hatchPortGeo.rotateX(Math.PI * 0.5);
    const hatchPort = makeMesh('eva_hatch_porthole', hatchPortGeo, matTrim);
    hatchPort.position.set(-hatchW * 0.46, 0.08 * S, 0.058 * S);
    hatchOffset.add(hatchPort);
    hatchPortGeo.dispose();

    // --- 6. REAR EQUIPMENT BAY, TANKS & RADIATORS (BACK_34 POLISH) ---
    const aftBay = markNamedPart(makeMesh(
        'ascent_aft_equipment_bay',
        bakeConvexEdgeHighlight(makeRoundedBox(1.12 * S, 0.96 * S, 0.54 * S, 0.06 * S, 2, 2.45)),
        matTrim
    ));
    aftBay.position.set(0, cabinCenterY - 0.02 * S, -L.ascentD * 0.56);
    ascentGroup.add(aftBay);

    const tankGeo = makeLatheProfile([
        [0, -L.rTank],
        [L.rTank * 0.72, -L.rTank * 0.76],
        [L.rTank, 0],
        [L.rTank * 0.72, L.rTank * 0.76],
        [0, L.rTank]
    ], 16);
    for (const sgn of [-1, 1]) {
        const tank = makeMesh(`aft_helium_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matFoil);
        tank.position.set(sgn * 0.34 * S, cabinCenterY + 0.14 * S, -L.ascentD * 0.78);
        ascentGroup.add(tank);
    }
    tankGeo.dispose();

    const radFinGeo = makeRoundedBox(0.86 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`aft_radiator_fin_${f + 1}`, radFinGeo, matStrut);
        fin.position.set(0, L.ascentBaseY + 0.24 * S + f * 0.12 * S, -L.ascentD * 0.76);
        ascentGroup.add(fin);
    }
    radFinGeo.dispose();

    // Propellant umbilical pipe flanges on rear-left and rear-right (matching port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.035 * S], [0.075 * S, 0.035 * S], [0.075 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`umbilical_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matStrut);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * 0.56 * S, cabinCenterY - 0.22 * S, -L.ascentD * 0.56);
        ascentGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // --- 7. FOUR CORNER RCS QUAD THRUSTER CLUSTERS ---
    const rcsNozGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.048 * S, 0.095 * S], [0, 0.095 * S]
    ], 10);
    const rcsPodGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.14 * S, 0.025 * S, 1, 2.5);
    const rcsCorners = [
        { tag: 'fl', sx: 1, sz: 1 },
        { tag: 'fr', sx: -1, sz: 1 },
        { tag: 'bl', sx: 1, sz: -1 },
        { tag: 'br', sx: -1, sz: -1 }
    ];
    for (const rc of rcsCorners) {
        const rcsGrp = makeGroup(`rcs_quad_${rc.tag}`);
        rcsGrp.position.set(rc.sx * (L.ascentW * 0.56), cabinCenterY + 0.18 * S, rc.sz * (L.ascentD * 0.42));
        rcsGrp.add(makeMesh(`rcs_pod_${rc.tag}`, rcsPodGeo, matTrim));

        const nozUp = makeMesh(`rcs_noz_u_${rc.tag}`, rcsNozGeo, matStrut);
        nozUp.position.y = 0.06 * S;
        const nozDn = makeMesh(`rcs_noz_d_${rc.tag}`, rcsNozGeo, matStrut);
        nozDn.rotation.x = Math.PI;
        nozDn.position.y = -0.06 * S;
        const nozOut = makeMesh(`rcs_noz_o_${rc.tag}`, rcsNozGeo, matStrut);
        nozOut.rotation.z = -rc.sx * Math.PI * 0.5;
        nozOut.position.x = rc.sx * 0.06 * S;
        const nozFwd = makeMesh(`rcs_noz_f_${rc.tag}`, rcsNozGeo, matStrut);
        nozFwd.rotation.x = rc.sz * Math.PI * 0.5;
        nozFwd.position.z = rc.sz * 0.06 * S;

        rcsGrp.add(nozUp, nozDn, nozOut, nozFwd);
        ascentGroup.add(rcsGrp);

        // Localized corner navigation strobe light
        const navLamp = makeMesh(`nav_strobe_${rc.tag}`, new THREE.SphereGeometry(0.036 * S, 8, 6), matGlow, false);
        navLamp.position.set(rc.sx * (L.ascentW * 0.56), cabinCenterY + 0.34 * S, rc.sz * (L.ascentD * 0.42));
        ascentGroup.add(navLamp);
    }
    rcsNozGeo.dispose();
    rcsPodGeo.dispose();

    // --- 8. ZENITH DOCKING COLLAR (TOP_DOWN POLISH) ---
    const roofY = L.ascentBaseY + L.ascentH;
    const dockGeo = makeLatheProfile([
        [0, 0],
        [L.rDock * 1.12, 0],
        [L.rDock * 1.12, 0.06 * S],
        [L.rDock, 0.08 * S],
        [L.rDock, 0.18 * S],
        [0, 0.18 * S]
    ], 18);
    const dockCollar = markNamedPart(makeMesh('zenith_docking_collar', dockGeo, matTrim));
    dockCollar.position.set(0, roofY - 0.02 * S, -0.02 * S);
    ascentGroup.add(dockCollar);
    dockGeo.dispose();

    mountSurfaceDecal('zenith_dock_dial', dockCollar, matDockDial, [L.rDock * 1.65, L.rDock * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: ascentGroup
    });

    // --- 9. ROTARY MECHANISM: S-BAND HIGH-GAIN RADAR DISH (turret_yaw_pivot -> radar_dish_pivot) ---
    const radarMastBase = makeMesh('radar_mast_pedestal', makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.11 * S, 0.18 * S], [0, 0.18 * S]
    ], 12), matTrim);
    radarMastBase.position.set(0.46 * S, roofY - 0.03 * S, 0.36 * S);
    ascentGroup.add(radarMastBase);

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', ascentGroup, [0.46 * S, roofY + 0.14 * S, 0.36 * S], {
        role: 'radar_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const yawDrum = makeMesh('radar_yaw_drum', makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.10 * S, 0.16 * S], [0, 0.16 * S]
    ], 12), matRotorTrim);
    turretYawPivot.add(yawDrum);

    const yokeL = makeMesh('radar_yoke_l', makeRoundedBox(0.035 * S, 0.20 * S, 0.06 * S, 0.008 * S, 1, 2.5), matRotorMetal);
    yokeL.position.set(0.095 * S, 0.22 * S, 0);
    const yokeR = makeMesh('radar_yoke_r', makeRoundedBox(0.035 * S, 0.20 * S, 0.06 * S, 0.008 * S, 1, 2.5), matRotorMetal);
    yokeR.position.set(-0.095 * S, 0.22 * S, 0);
    turretYawPivot.add(yokeL, yokeR);

    const radarDishPivot = markNamedPart(mountPivotAtLocal('radar_dish_pivot', turretYawPivot, [0, 0.28 * S, 0], {
        role: 'radar_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    const dishOffset = makeOffsetGroup(radarDishPivot, 'radar_dish_offset', { rot: [-0.42, 0, 0] });

    const dishGeo = makeLatheProfile([
        [0, 0],
        [L.rDish * 0.38, 0.02 * S],
        [L.rDish * 0.78, 0.08 * S],
        [L.rDish, 0.16 * S],
        [L.rDish * 0.96, 0.18 * S],
        [L.rDish * 0.32, 0.06 * S],
        [0, 0.04 * S]
    ], 20);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('sband_radar_dish', dishGeo, matRotorMetal));
    dishOffset.add(dishMesh);
    dishGeo.dispose();

    const feedTip = makeMesh('sband_feedhorn', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.024 * S, 0.07 * S], [0, 0.07 * S]], 10), matRotorTrim);
    feedTip.rotation.x = Math.PI * 0.5;
    feedTip.position.set(0, 0, 0.24 * S);
    dishOffset.add(feedTip);
    for (let k = 0; k < 3; k++) {
        const ka = (k * Math.PI * 2) / 3;
        const rimPt = [Math.cos(ka) * L.rDish * 0.72, Math.sin(ka) * L.rDish * 0.72, 0.10 * S];
        makeStrutBetween(`sband_feed_strut_${k + 1}`, rimPt, [0, 0, 0.25 * S], 0.008 * S, matRotorMetal, { embed: 0.01 * S, radialSeg: 6, parent: dishOffset });
    }

    // --- 10. SECONDARY ROTARY BEACON (rotor_pivot) ---
    const beaconPed = makeMesh('beacon_mast_base', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.07 * S, 0.20 * S], [0, 0.20 * S]], 10), matTrim);
    beaconPed.position.set(-0.46 * S, roofY - 0.03 * S, 0.34 * S);
    ascentGroup.add(beaconPed);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', ascentGroup, [-0.46 * S, roofY + 0.16 * S, 0.34 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const beaconCap = makeMesh('beacon_rotor_housing', makeLatheProfile([
        [0, 0], [0.08 * S, 0], [0.08 * S, 0.10 * S], [0.05 * S, 0.14 * S], [0, 0.14 * S]
    ], 12), matRotorTrim);
    const beaconLens = makeMesh('beacon_rotor_lens', new THREE.SphereGeometry(0.055 * S, 10, 8), matGlow, false);
    beaconLens.position.set(0, 0.14 * S, 0);
    const beaconFin = makeMesh('beacon_rotor_vane', makeRoundedBox(0.24 * S, 0.025 * S, 0.04 * S, 0.006 * S, 1, 2.5), matRotorMetal);
    beaconFin.position.set(0, 0.06 * S, 0);
    rotorPivot.add(beaconCap, beaconLens, beaconFin);

    // --- 11. STRUCTURAL KNOB: ASYMMETRIC DEPLOYABLE SOLAR WING & TELEMETRY BOOM ---
    if (hasSolarWing) {
        const wingPivot = markNamedPart(mountPivotAtLocal('solar_wing_pivot', ascentGroup, [-L.ascentW * 0.72, cabinCenterY + 0.10 * S, -0.06 * S], {
            role: 'solar_wing', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-25, 25] }
        }));
        const wingOffset = makeOffsetGroup(wingPivot, 'solar_wing_offset', { rot: [0.18, 0, 0.08] });

        const yokeArm = makeMesh('solar_wing_arm', makeRoundedBox(0.32 * S, 0.08 * S, 0.10 * S, 0.015 * S, 1, 2.5), matTrim);
        yokeArm.position.set(-0.12 * S, 0, 0);
        wingOffset.add(yokeArm);

        const panelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.036 * S, 0.84 * S, 0.010 * S, 1, 2.5));
        for (let p = 0; p < 3; p++) {
            const px = -0.44 * S - p * 0.49 * S;
            const panel = markNamedPart(makeMesh(`solar_panel_seg_${p + 1}`, panelGeo, matTrim));
            panel.position.set(px, 0, 0);
            wingOffset.add(panel);
            mountSurfaceDecal(`solar_cell_face_${p + 1}`, panel, matSolarCell, [0.40 * S, 0.76 * S], {
                face: '+y', surfaceOffset: 0.0045 * S, parent: wingOffset
            });
            if (p < 2) {
                makeStrutBetween(`solar_hinge_a_${p + 1}`, [px - 0.22 * S, 0, 0.24 * S], [px - 0.27 * S, 0, 0.24 * S], 0.014 * S, matStrut, { embed: 0.02 * S, radialSeg: 6, parent: wingOffset });
                makeStrutBetween(`solar_hinge_b_${p + 1}`, [px - 0.22 * S, 0, -0.24 * S], [px - 0.27 * S, 0, -0.24 * S], 0.014 * S, matStrut, { embed: 0.02 * S, radialSeg: 6, parent: wingOffset });
            }
        }
        panelGeo.dispose();

        // Asymmetric aft-left telemetry magnetometer boom
        const boomBase = [L.ascentW * 0.58, cabinCenterY + 0.16 * S, -0.32 * S];
        const boomTip = [L.ascentW * 0.96, cabinCenterY + 0.56 * S, -0.82 * S];
        makeStrutBetween('telemetry_boom_rod', boomBase, boomTip, [0.024 * S, 0.016 * S], matStrut, { embed: 0.03 * S, radialSeg: 8, parent: ascentGroup });
        const magNode = makeMesh('telemetry_magnetometer', new THREE.SphereGeometry(0.085 * S, 12, 10), matFoil);
        magNode.position.set(boomTip[0], boomTip[1], boomTip[2]);
        ascentGroup.add(magNode);
    }

    // --- 12. STANDARD SOCKETS & ANALYTICAL COLLIDERS ---
    addSocket('port_a', animGroup, [-0.70 * S, cabinCenterY - 0.22 * S, -L.ascentD * 0.56], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.70 * S, cabinCenterY - 0.22 * S, -L.ascentD * 0.56], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, nozzleYTop - L.nozzleH, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('top_stack', animGroup, [0, roofY + 0.16 * S, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(descentGroup, { name: 'col_lander_descent', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(ascentGroup, { name: 'col_lander_ascent', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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