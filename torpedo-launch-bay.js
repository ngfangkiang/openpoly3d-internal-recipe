// Asset: torpedo_launch_bay | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Naval Submarine Torpedo Launch Bay
// 4-View Polish: Armored muzzle blast doors, staged torpedo rail, rear breech gear, telemetry console & air flasks

export const meta = {
    id: 'torpedo_launch_bay',
    name: 'Torpedo Launch Bay',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'projectile_launcher', 'articulated_hatch'],
    sceneTags: ['torpedo', 'launch_bay', 'submarine', 'naval', 'military', 'machinery', 'ordnance'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'naval_slate', options: ['naval_slate', 'deep_abyss', 'tactical_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tubeCount: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasLoadingCrane: { type: 'boolean', group: 'structure', default: true },
        hatchOpen: { type: 'number', group: 'state', default: 0.35, min: 0, max: 1, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Twin Naval Launch Bay',
            values: { colorway: 'naval_slate', accentColor: '', tubeCount: 2, hasLoadingCrane: true, hatchOpen: 0.35, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Single Tube',
            values: { colorway: 'tactical_olive', accentColor: '', tubeCount: 1, hasLoadingCrane: false, hatchOpen: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Triple Heavy Salvo Bay',
            values: { colorway: 'deep_abyss', accentColor: '', tubeCount: 3, hasLoadingCrane: true, hatchOpen: 0.85, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Armed Red-Alert',
            values: { colorway: 'naval_slate', accentColor: '#00E5FF', tubeCount: 2, hasLoadingCrane: true, hatchOpen: 0.65, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Low-Profile Triple Deck',
            values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', tubeCount: 3, hasLoadingCrane: false, hatchOpen: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['heavy_torpedo_ordnance', 'submarine_sonar_console', 'naval_air_compressor_manifold', 'bulkhead_watertight_door'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeStrutBetween, makeRoundedBox, makeCogPoints, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['naval_slate', 'deep_abyss', 'tactical_olive'], 'naval_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tubeCount = clampInt(options.tubeCount, 1, 3, 2);
    const hasLoadingCrane = options.hasLoadingCrane !== undefined ? Boolean(options.hasLoadingCrane) : true;
    const hatchOpen = clamp(options.hatchOpen, 0, 1, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tubeCount, hasLoadingCrane, hatchOpen, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        naval_slate: {
            hull: '#4B5868',
            frame: '#2E3642',
            base: '#232830',
            brass: '#D4A24C',
            steel: '#B8C4D0',
            warhead: '#C93B4B',
            glow: '#FF9E2C'
        },
        deep_abyss: {
            hull: '#2E435A',
            frame: '#1E2936',
            base: '#1B2028',
            brass: '#CFA052',
            steel: '#C4D0DC',
            warhead: '#E06C2B',
            glow: '#00E5FF'
        },
        tactical_olive: {
            hull: '#4A5946',
            frame: '#2F362E',
            base: '#232722',
            brass: '#C99B44',
            steel: '#B0BAC2',
            warhead: '#D48A28',
            glow: '#FF5E3A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.naval_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tubeSpacingVal = 0.56 * S;
    const hullWVal = (tubeCount === 1 ? 0.92 : tubeCount === 2 ? 1.48 : 2.04) * S;
    const baseWVal = hullWVal + 0.72 * S;
    const baseHVal = 0.16 * S;
    const baseDVal = 1.48 * S;
    const hullHVal = 0.96 * S;
    const hullDVal = 0.96 * S;
    const tubeCenterYVal = baseHVal + 0.48 * S;
    const tubeLenVal = 1.24 * S;

    const L = strictLayout({
        S,
        tubeCount,
        hasLoadingCrane,
        hatchOpen,
        smoothness: roleProfile.smoothness || 2.5,
        baseW: baseWVal,
        baseH: baseHVal,
        baseD: baseDVal,
        hullW: hullWVal,
        hullH: hullHVal,
        hullD: hullDVal,
        hullCenterY: baseHVal + hullHVal * 0.5 - 0.015 * S,
        tubeSpacing: tubeSpacingVal,
        tubeCenterY: tubeCenterYVal,
        tubeLen: tubeLenVal,
        rTube: 0.205 * S,
        rTubeInner: 0.168 * S,
        rMuzzleCollar: 0.242 * S,
        rTorpedo: 0.132 * S,
        rGear: 0.215 * S,
        rValve: 0.155 * S,
        rFlask: 0.105 * S,
        gantryTopY: baseHVal + hullHVal + 0.54 * S
    });

    const matBase = makeMat('mat_bay_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber', weathering: 'subtle'
    });
    const matHull = makeMat('mat_bay_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.62, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_bay_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
    });
    const matBrassZ = makeMat('mat_bay_brass_z', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBrassY = makeMat('mat_bay_brass_y', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matSteel = makeMat('mat_bay_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWarhead = makeMat('mat_bay_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.46, metalness: 0.10
    });
    const matGlass = makeMat('mat_bay_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_bay_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_bay_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -2; i < 14; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 20, 0);
            ctx2d.lineTo(i * 44 + 4, 24);
            ctx2d.lineTo(i * 44 - 16, 24);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#9AA8B8';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(8, 30, w - 16, h - 38);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`TORPEDO BAY 0${tubeCount}`, w * 0.5, h * 0.64, w - 36);
    }, { width: 512, height: 128, roughness: 0.55, metalness: 0.12 });

    const matConsoleScreen = makeCanvasDecal('mat_bay_console', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1720';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E4A5C';
        ctx2d.lineWidth = 3;
        for (let gx = 32; gx < w; gx += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
        }
        for (let gy = 32; gy < h; gy += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath(); ctx2d.arc(w * 0.30, h * 0.52, h * 0.34, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.arc(w * 0.30, h * 0.52, h * 0.18, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.30, h * 0.52); ctx2d.lineTo(w * 0.44, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TUBES ARMED', w * 0.54, h * 0.32, w * 0.42);
        ctx2d.fillStyle = '#DCE8F2';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText(`SALVO: 0${tubeCount}`, w * 0.54, h * 0.55, w * 0.42);
        ctx2d.fillText('PRESS: 240 BAR', w * 0.54, h * 0.76, w * 0.42);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_bay_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
        for (let a = 0; a < 9; a++) {
            const ang = Math.PI * 0.75 + (a / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = a >= 7 ? '#FF3B6B' : '#DCE4EC';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.29, h * 0.5 + Math.sin(ang) * h * 0.29);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.37, h * 0.5 + Math.sin(ang) * h * 0.37);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.naval_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bay_hull) matByName.mat_bay_hull.color.set(p.hull);
        if (matByName.mat_bay_frame) matByName.mat_bay_frame.color.set(p.frame);
        if (matByName.mat_bay_base) matByName.mat_bay_base.color.set(p.base);
        if (matByName.mat_bay_brass_z) matByName.mat_bay_brass_z.color.set(p.brass);
        if (matByName.mat_bay_brass_y) matByName.mat_bay_brass_y.color.set(p.brass);
        if (matByName.mat_bay_steel) matByName.mat_bay_steel.color.set(p.steel);
        if (matByName.mat_bay_warhead) matByName.mat_bay_warhead.color.set(p.warhead);
        if (matByName.mat_bay_glow) {
            matByName.mat_bay_glow.color.set(g);
            setDayEmissive(matByName.mat_bay_glow, g, 0.30);
            setNightEmissive(matByName.mat_bay_glow, g, 1.60);
        }
        if (matByName.mat_bay_console) {
            setDayEmissive(matByName.mat_bay_console, g, 0.28);
            setNightEmissive(matByName.mat_bay_console, g, 1.15);
        }
        if (matByName.mat_bay_gauge) {
            setDayEmissive(matByName.mat_bay_gauge, g, 0.20);
            setNightEmissive(matByName.mat_bay_gauge, g, 1.05);
        }
    });

    const mainBodyGroup = makeGroup('bay_main_assembly');
    animGroup.add(mainBodyGroup);

    const deckPlinth = markNamedPart(makeMesh(
        'bay_deck_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, L.smoothness)),
        matBase
    ));
    deckPlinth.position.set(0, L.baseH * 0.5, 0);
    mainBodyGroup.add(deckPlinth);

    const skirtGeo = makeRoundedBox(L.baseW - 0.14 * S, 0.048 * S, 0.045 * S, 0.010 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const skirt = makeMesh(`bay_deck_bumper_${sz > 0 ? 'f' : 'b'}`, skirtGeo, matFrame);
        skirt.position.set(0, L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.008 * S));
        mainBodyGroup.add(skirt);
    }
    skirtGeo.dispose();

    const anchorBoltGeo = makeRoundedBox(0.068 * S, 0.036 * S, 0.068 * S, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`bay_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrassZ);
            bolt.position.set(sx * (L.baseW * 0.45), L.baseH + 0.012 * S, sz * (L.baseD * 0.43));
            mainBodyGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    const bulkhead = markNamedPart(makeMesh(
        'bay_armored_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.045 * S, 2, L.smoothness, 0.96)),
        matHull
    ));
    bulkhead.position.set(0, L.hullCenterY, -0.04 * S);
    mainBodyGroup.add(bulkhead);

    const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.84, 0.16 * S, 0.06 * S, 0.014 * S, 2, 2.5));
    const fascia = markNamedPart(makeMesh('bay_front_fascia', fasciaGeo, matFrame));
    fascia.position.set(0, L.baseH + L.hullH - 0.12 * S, -0.04 * S + L.hullD * 0.5 + 0.012 * S);
    mainBodyGroup.add(fascia);

    mountSurfaceDecal('bay_stencil_decal', fascia, matStencil, [Math.min(L.hullW * 0.76, 0.76 * S), 0.13 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: mainBodyGroup
    });

    const buttressPts = [
        [-0.22 * S, 0],
        [0.24 * S, 0],
        [0.14 * S, L.hullH * 0.88],
        [-0.22 * S, L.hullH * 0.88]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.075 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`bay_side_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matFrame);
        rib.position.set(sx * (L.hullW * 0.5 + 0.018 * S), L.baseH - 0.01 * S, -0.06 * S);
        mainBodyGroup.add(rib);
    }
    buttressGeo.dispose();

    const tubeOffsets = tubeCount === 1
        ? [0]
        : tubeCount === 2
            ? [-L.tubeSpacing * 0.5, L.tubeSpacing * 0.5]
            : [-L.tubeSpacing, 0, L.tubeSpacing];

    const outerBarrelGeo = makeLatheProfile([
        [0, -L.tubeLen * 0.5],
        [L.rTube, -L.tubeLen * 0.5],
        [L.rTube, L.tubeLen * 0.38],
        [L.rMuzzleCollar, L.tubeLen * 0.40],
        [L.rMuzzleCollar, L.tubeLen * 0.50],
        [L.rTubeInner, L.tubeLen * 0.50],
        [L.rTubeInner, L.tubeLen * 0.12],
        [0, L.tubeLen * 0.12]
    ], 18);
    outerBarrelGeo.rotateX(Math.PI * 0.5);

    const doorDiscGeo = makeLatheProfile([
        [0, -0.028 * S],
        [L.rMuzzleCollar * 0.90, -0.028 * S],
        [L.rMuzzleCollar * 0.95, 0],
        [L.rMuzzleCollar * 0.84, 0.036 * S],
        [L.rMuzzleCollar * 0.48, 0.052 * S],
        [0, 0.056 * S]
    ], 16);
    doorDiscGeo.rotateX(Math.PI * 0.5);

    const hingeKnuckleGeo = makeRoundedBox(0.11 * S, 0.055 * S, 0.075 * S, 0.012 * S, 1, 2.5);
    const muzzleBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.04 * S, 6);
    muzzleBoltGeo.rotateX(Math.PI * 0.5);
    const breechCapGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rTube * 0.92, -0.06 * S],
        [L.rTube * 1.04, -0.02 * S],
        [L.rTube * 1.04, 0.04 * S],
        [0, 0.04 * S]
    ], 16);
    breechCapGeo.rotateX(Math.PI * 0.5);

    const tubeFrontZ = -0.04 * S + L.tubeLen * 0.5;
    const tubeRearZ = -0.04 * S - L.tubeLen * 0.5;
    const primaryTubeIdx = tubeCount === 2 ? 0 : Math.floor(tubeCount / 2);
    const primaryTubeX = tubeOffsets[primaryTubeIdx];

    for (const [idx, tx] of tubeOffsets.entries()) {
        const tNum = idx + 1;
        const barrel = markNamedPart(makeMesh(`bay_launch_tube_${tNum}`, outerBarrelGeo, matSteel));
        barrel.position.set(tx, L.tubeCenterY, -0.04 * S);
        mainBodyGroup.add(barrel);

        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2 + Math.PI / 6;
            const mBolt = makeMesh(`bay_muzzle_bolt_${tNum}_${b + 1}`, muzzleBoltGeo, matBrassZ);
            mBolt.position.set(
                tx + Math.cos(ang) * (L.rMuzzleCollar * 0.87),
                L.tubeCenterY + Math.sin(ang) * (L.rMuzzleCollar * 0.87),
                tubeFrontZ - 0.005 * S
            );
            mainBodyGroup.add(mBolt);
        }

        const hingePivot = markNamedPart(mountPivotAtLocal(
            `door_tube_${tNum}_pivot`,
            animGroup,
            [tx, L.tubeCenterY + L.rMuzzleCollar * 0.96, tubeFrontZ + 0.018 * S],
            { role: 'hatch_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: hatchOpen }
        ));
        const openAngleRad = -hatchOpen * 1.55;
        const doorOffset = makeOffsetGroup(hingePivot, `door_tube_${tNum}_offset`, { rot: [openAngleRad, 0, 0], pos: [0, 0, 0] });

        const knuckle = makeMesh(`bay_door_hinge_${tNum}`, hingeKnuckleGeo, matFrame);
        knuckle.position.set(0, 0, -0.012 * S);
        doorOffset.add(knuckle);

        const doorDisc = markNamedPart(makeMesh(`bay_muzzle_door_${tNum}`, doorDiscGeo, matFrame));
        doorDisc.position.set(0, -L.rMuzzleCollar * 0.96, 0.012 * S);
        doorOffset.add(doorDisc);

        const lockBarGeo = makeRoundedBox(L.rMuzzleCollar * 1.15, 0.036 * S, 0.028 * S, 0.008 * S, 1, 2.5);
        const lockBar = makeMesh(`bay_door_lockbar_${tNum}`, lockBarGeo, matBrassZ);
        lockBar.position.set(0, -L.rMuzzleCollar * 0.96, 0.062 * S);
        doorOffset.add(lockBar);
        lockBarGeo.dispose();

        const breechCap = makeMesh(`bay_breech_cap_${tNum}`, breechCapGeo, matFrame);
        breechCap.position.set(tx, L.tubeCenterY, tubeRearZ - 0.015 * S);
        mainBodyGroup.add(breechCap);
    }
    outerBarrelGeo.dispose();
    doorDiscGeo.dispose();
    hingeKnuckleGeo.dispose();
    muzzleBoltGeo.dispose();
    breechCapGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal(
        'gear_pivot',
        animGroup,
        [primaryTubeX, L.tubeCenterY, tubeRearZ - 0.085 * S],
        {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }
    ));
    const breechGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.46),
        0.055 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('bay_breech_lock_gear', breechGearGeo, matBrassZ)));
    breechGearGeo.dispose();

    const breechHubGeo = makeLatheProfile([
        [0, -0.05 * S], [0.072 * S, -0.05 * S], [0.072 * S, 0.05 * S], [0, 0.05 * S]
    ], 12);
    breechHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('bay_breech_gear_hub', breechHubGeo, matFrame));
    breechHubGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal(
        'recoil_pivot',
        animGroup,
        [primaryTubeX, L.tubeCenterY, tubeFrontZ - 0.22 * S],
        {
            role: 'launch_rail', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'],
            limitsMeters: { z: [-0.12 * S, 0.44 * S] }, defaultOpenRatio: hatchOpen
        }
    ));
    const torpedoOffset = makeOffsetGroup(recoilPivot, 'torpedo_slide_offset', {
        rot: [0, 0, 0],
        pos: [0, 0, hatchOpen * 0.34 * S]
    });

    const torpedoBodyGeo = makeLatheProfile([
        [0, -0.34 * S],
        [L.rTorpedo * 0.58, -0.34 * S],
        [L.rTorpedo * 0.96, -0.20 * S],
        [L.rTorpedo, 0.14 * S],
        [L.rTorpedo * 0.86, 0.24 * S],
        [L.rTorpedo * 0.48, 0.31 * S],
        [0, 0.33 * S]
    ], 16);
    torpedoBodyGeo.rotateX(Math.PI * 0.5);
    torpedoOffset.add(markNamedPart(makeMesh('bay_staged_torpedo', torpedoBodyGeo, matSteel)));
    torpedoBodyGeo.dispose();

    const warheadBandGeo = makeLatheProfile([
        [0, 0.13 * S],
        [L.rTorpedo * 1.03, 0.13 * S],
        [L.rTorpedo * 1.01, 0.21 * S],
        [0, 0.21 * S]
    ], 16);
    warheadBandGeo.rotateX(Math.PI * 0.5);
    torpedoOffset.add(makeMesh('bay_torpedo_warhead_band', warheadBandGeo, matWarhead));
    warheadBandGeo.dispose();

    const finGeo = makeRoundedBox(0.018 * S, 0.08 * S, 0.11 * S, 0.004 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const ang = f * Math.PI * 0.5;
        const fin = makeMesh(`bay_torpedo_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(Math.cos(ang) * (L.rTorpedo * 0.72), Math.sin(ang) * (L.rTorpedo * 0.72), -0.26 * S);
        fin.rotation.z = ang;
        torpedoOffset.add(fin);
    }
    finGeo.dispose();

    const consoleGroup = makeGroup('bay_console_wing');
    animGroup.add(consoleGroup);
    const consoleX = L.hullW * 0.5 + 0.22 * S;
    const consolePedestal = markNamedPart(makeMesh(
        'bay_console_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.68 * S, 0.38 * S, 0.025 * S, 2, 2.5)),
        matFrame
    ));
    consolePedestal.position.set(consoleX, L.baseH + 0.33 * S, 0.16 * S);
    consoleGroup.add(consolePedestal);

    const screenHousing = markNamedPart(makeMesh(
        'bay_console_housing',
        makeRecessedPanel(0.32 * S, 0.22 * S, 0.14 * S, 0.026 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' }),
        matHull
    ));
    screenHousing.position.set(consoleX, L.baseH + 0.72 * S, 0.22 * S);
    screenHousing.rotation.x = -0.32;
    consoleGroup.add(screenHousing);

    mountSurfaceDecal('bay_console_screen_decal', screenHousing, matConsoleScreen, [0.25 * S, 0.15 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: consoleGroup
    });

    const screenGlass = makeMesh('bay_console_glass', makeRoundedBox(0.255 * S, 0.155 * S, 0.008 * S, 0.003 * S, 1, 2.4), matGlass, false);
    screenGlass.position.set(consoleX, L.baseH + 0.725 * S, 0.278 * S);
    screenGlass.rotation.x = -0.32;
    consoleGroup.add(screenGlass);

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.088 * S, 0.036 * S], [0.072 * S, 0.044 * S], [0, 0.044 * S]
    ], 16);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('bay_pressure_gauge_bezel', gaugeBezelGeo, matBrassZ);
    gaugeBezel.position.set(consoleX, L.baseH + 0.46 * S, 0.35 * S);
    consoleGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('bay_pressure_gauge_dial', gaugeBezel, matGauge, [0.132 * S, 0.132 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: consoleGroup
    });

    const conduitGeo = makeTaperedTube([
        [consoleX - 0.12 * S, L.baseH + 0.58 * S, 0.06 * S],
        [L.hullW * 0.5 + 0.06 * S, L.baseH + 0.56 * S, -0.02 * S],
        [L.hullW * 0.5 - 0.04 * S, L.baseH + 0.52 * S, -0.06 * S]
    ], 0.026 * S, 10, 8);
    consoleGroup.add(makeMesh('bay_console_conduit', conduitGeo, matFrame));
    conduitGeo.dispose();

    const flaskX = -(L.hullW * 0.5 + 0.19 * S);
    const flaskGeo = makeLatheProfile([
        [0, 0],
        [L.rFlask * 0.92, 0],
        [L.rFlask, 0.05 * S],
        [L.rFlask, 0.56 * S],
        [L.rFlask * 0.65, 0.66 * S],
        [L.rFlask * 0.32, 0.70 * S],
        [L.rFlask * 0.32, 0.76 * S],
        [0, 0.76 * S]
    ], 14);
    const flaskBandGeo = makeRoundedBox(L.rFlask * 2.15, 0.036 * S, L.rFlask * 2.15, 0.010 * S, 1, 2.5);
    for (const [fIdx, fz] of [-0.20 * S, 0.12 * S].entries()) {
        const flask = markNamedPart(makeMesh(`bay_air_flask_${fIdx + 1}`, flaskGeo, matSteel));
        flask.position.set(flaskX, L.baseH - 0.01 * S, fz);
        mainBodyGroup.add(flask);
        const band = makeMesh(`bay_flask_strap_${fIdx + 1}`, flaskBandGeo, matFrame);
        band.position.set(flaskX + 0.03 * S, L.baseH + 0.34 * S, fz);
        mainBodyGroup.add(band);
    }
    flaskGeo.dispose();
    flaskBandGeo.dispose();

    const manifoldPipeGeo = makeTaperedTube([
        [flaskX, L.baseH + 0.75 * S, 0.12 * S],
        [flaskX, L.baseH + 0.80 * S, -0.04 * S],
        [flaskX, L.baseH + 0.75 * S, -0.20 * S]
    ], 0.026 * S, 10, 8);
    mainBodyGroup.add(makeMesh('bay_air_manifold_bridge', manifoldPipeGeo, matBrassZ));
    manifoldPipeGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S], [0.082 * S, 0.032 * S], [0.082 * S, 0.13 * S], [0, 0.13 * S]
    ], 12);
    const sidePort = markNamedPart(makeMesh('bay_pipe_port_a', flangeGeo, matFrame));
    sidePort.rotation.z = Math.PI * 0.5;
    sidePort.position.set(flaskX - L.rFlask + 0.02 * S, L.baseH + 0.42 * S, -0.04 * S);
    mainBodyGroup.add(sidePort);

    const rearPort = markNamedPart(makeMesh('bay_pipe_port_b', flangeGeo, matFrame));
    rearPort.rotation.x = -Math.PI * 0.5;
    rearPort.position.set(-L.hullW * 0.28, L.baseH + 0.26 * S, -0.04 * S - L.hullD * 0.5 + 0.02 * S);
    mainBodyGroup.add(rearPort);
    flangeGeo.dispose();

    const topY = L.baseH + L.hullH - 0.02 * S;
    const louverGeo = makeRoundedBox(0.28 * S, 0.036 * S, 0.36 * S, 0.008 * S, 1, 2.5);
    const louver = makeMesh('bay_top_louver_pack', louverGeo, matFrame);
    louver.position.set(-L.hullW * 0.28, topY + 0.012 * S, -0.06 * S);
    mainBodyGroup.add(louver);
    louverGeo.dispose();

    const valveStem = makeMesh(
        'bay_valve_stem',
        makeLatheProfile([[0, 0], [0.055 * S, 0], [0.045 * S, 0.10 * S], [0, 0.10 * S]], 10),
        matFrame
    );
    valveStem.position.set(0, topY - 0.01 * S, -0.06 * S);
    mainBodyGroup.add(valveStem);

    const rotorPivot = markNamedPart(mountPivotAtLocal(
        'rotor_pivot',
        animGroup,
        [0, topY + 0.10 * S, -0.06 * S],
        { role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] } }
    ));
    const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 16);
    valveRimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('bay_top_valve_rim', valveRimGeo, matBrassY)));
    valveRimGeo.dispose();
    const spokeGeo = makeRoundedBox(L.rValve * 1.9, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const sp1 = makeMesh('bay_valve_spoke_1', spokeGeo, matFrame);
    const sp2 = makeMesh('bay_valve_spoke_2', spokeGeo, matFrame);
    sp2.rotation.y = Math.PI * 0.5;
    rotorPivot.add(sp1, sp2);
    spokeGeo.dispose();

    const beaconX = L.hullW * 0.32;
    const beaconBase = makeMesh(
        'bay_beacon_base',
        makeLatheProfile([[0, 0], [0.072 * S, 0], [0.066 * S, 0.042 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]], 12),
        matFrame
    );
    beaconBase.position.set(beaconX, topY - 0.008 * S, 0.18 * S);
    const beaconDome = markNamedPart(makeMesh('bay_status_beacon', new THREE.SphereGeometry(0.058 * S, 12, 8), matGlow, false));
    beaconDome.position.set(beaconX, topY + 0.064 * S, 0.18 * S);
    mainBodyGroup.add(beaconBase, beaconDome);

    let gantryGroup = null;
    if (hasLoadingCrane) {
        gantryGroup = makeGroup('bay_loading_gantry');
        animGroup.add(gantryGroup);
        const postX = L.hullW * 0.5 + 0.06 * S;
        const postZ = -0.34 * S;
        const postH = L.gantryTopY - L.baseH;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, postH, 0.11 * S, 0.016 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            const post = makeMesh(`bay_gantry_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matFrame);
            post.position.set(sx * postX, L.baseH + postH * 0.5 - 0.015 * S, postZ);
            gantryGroup.add(post);

            makeStrutBetween(
                `bay_gantry_brace_${sx > 0 ? 'l' : 'r'}`,
                [sx * postX, L.gantryTopY - 0.24 * S, postZ],
                [sx * (postX - 0.22 * S), L.gantryTopY - 0.04 * S, postZ],
                0.026 * S, matFrame, { embed: 0.02 * S, parent: gantryGroup }
            );
        }
        postGeo.dispose();

        const beamW = postX * 2 + 0.22 * S;
        const crossBeam = markNamedPart(makeMesh(
            'bay_gantry_ibeam',
            bakeConvexEdgeHighlight(makeRoundedBox(beamW, 0.11 * S, 0.14 * S, 0.018 * S, 2, 2.5)),
            matHull
        ));
        crossBeam.position.set(0, L.gantryTopY, postZ);
        gantryGroup.add(crossBeam);

        const trolleyX = tubeCount === 2 ? 0.24 * S : 0.18 * S;
        const trolley = markNamedPart(makeMesh(
            'bay_hoist_trolley',
            makeRoundedBox(0.24 * S, 0.14 * S, 0.20 * S, 0.018 * S, 2, 2.5),
            matBrassZ
        ));
        trolley.position.set(trolleyX, L.gantryTopY - 0.06 * S, postZ);
        gantryGroup.add(trolley);

        makeStrutBetween(
            'bay_hoist_chain',
            [trolleyX, L.gantryTopY - 0.12 * S, postZ],
            [trolleyX, L.gantryTopY - 0.34 * S, postZ],
            0.016 * S, matSteel, { embed: 0.02 * S, parent: gantryGroup }
        );
        const hookGeo = new THREE.TorusGeometry(0.048 * S, 0.014 * S, 8, 12, Math.PI * 1.4);
        const hook = makeMesh('bay_hoist_hook', hookGeo, matBrassZ);
        hook.position.set(trolleyX, L.gantryTopY - 0.36 * S, postZ);
        gantryGroup.add(hook);
        hookGeo.dispose();
    }

    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.34 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [flaskX - L.rFlask - 0.11 * S, L.baseH + 0.42 * S, -0.04 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.hullW * 0.28, L.baseH + 0.26 * S, -0.04 * S - L.hullD * 0.5 - 0.11 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('custom_ordnance_cradle', animGroup, [0, topY + 0.04 * S, -0.34 * S], [0, 0, 0], { accepts: ['projectile'] });

    addAutoCollider(mainBodyGroup, { name: 'col_bay_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(consoleGroup, { name: 'col_bay_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (gantryGroup) {
        addAutoCollider(gantryGroup, { name: 'col_bay_gantry', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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