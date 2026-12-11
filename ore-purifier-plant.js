// Asset: ore_purifier_plant | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Heavy industrial rotary ore purifier plant with raw ore hopper, cyclone separator & gauge console.

export const meta = {
    id: 'ore_purifier_plant',
    name: 'Ore Purifier Plant',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'ore_processing'],
    sceneTags: ['ore', 'purifier', 'refinery', 'plant', 'factory', 'machinery', 'industrial', 'mining'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'smelter_ochre', options: ['smelter_ochre', 'cobalt_refinery', 'foundry_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drumTeeth: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasCycloneTower: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Smelter Ochre Plant', values: { colorway: 'smelter_ochre', accentColor: '', drumTeeth: 12, hasCycloneTower: true, hasValveWheel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Purifier', values: { colorway: 'foundry_iron', accentColor: '', drumTeeth: 8, hasCycloneTower: false, hasValveWheel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Cobalt Refinery', values: { colorway: 'cobalt_refinery', accentColor: '', drumTeeth: 16, hasCycloneTower: true, hasValveWheel: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Active', values: { colorway: 'smelter_ochre', accentColor: '#00E5FF', drumTeeth: 14, hasCycloneTower: true, hasValveWheel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low-Profile Skid Unit', values: { colorway: 'cobalt_refinery', accentColor: '#FF9E2C', drumTeeth: 12, hasCycloneTower: false, hasValveWheel: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ore_crusher_mill', 'conveyor_sorter_belt', 'molten_slag_hopper', 'industrial_smelter_furnace'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['smelter_ochre', 'cobalt_refinery', 'foundry_iron'], 'smelter_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drumTeeth = clampInt(options.drumTeeth, 8, 16, 12);
    const hasCycloneTower = options.hasCycloneTower !== undefined ? Boolean(options.hasCycloneTower) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, drumTeeth, hasCycloneTower, hasValveWheel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        smelter_ochre: { body: '#C98A32', drum: '#4B5563', iron: '#353C46', brass: '#D4A24C', concrete: '#5E6570', ore: '#555B66', glow: '#FF9E2C' },
        cobalt_refinery: { body: '#2F689C', drum: '#424E5E', iron: '#303742', brass: '#C8D2DC', concrete: '#5A626D', ore: '#4D5564', glow: '#00E5FF' },
        foundry_iron: { body: '#5A626E', drum: '#3C434E', iron: '#2A3038', brass: '#D4A24C', concrete: '#525862', ore: '#4A4E57', glow: '#FF5A36' }
    };
    const pal = PALETTES[colorway] || PALETTES.smelter_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 2.38 * S,
        baseH: 0.18 * S,
        baseD: 1.54 * S,
        deckH: 0.06 * S,
        deckTopY: 0.24 * S,
        drumY: 0.72 * S,
        drumZ: 0.06 * S,
        drumLen: 0.82 * S,
        rDrum: 0.27 * S,
        rGear: 0.34 * S,
        hopperX: -0.72 * S,
        hopperY: 0.94 * S,
        hopperZ: -0.18 * S,
        cycloneX: 0.78 * S,
        cycloneZ: -0.20 * S,
        rCyclone: 0.22 * S,
        consoleX: -0.74 * S,
        consoleZ: 0.44 * S,
        rGauge: 0.09 * S,
        valveX: 0.60 * S,
        valveY: 0.60 * S,
        valveZ: 0.46 * S,
        rValve: 0.15 * S,
        portY: 0.68 * S,
        portZ: -0.44 * S,
        hasCycloneTower,
        hasValveWheel
    });

    const matConcrete = makeMat('mat_purifier_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_purifier_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matBody = makeMat('mat_purifier_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.26, hdrMetalness: 0.52, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_purifier_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matDrumSpin = makeMat('mat_purifier_drum', 'primary_surface', {
        color: pal.drum, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.78, aoAxis: 'radial_z', microKind: 'panel_lines'
    });
    const matBrassSpin = makeMat('mat_purifier_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBrassStatic = makeMat('mat_purifier_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matOre = makeMat('mat_purifier_ore', 'stone_mineral', {
        color: pal.ore, roughness: 0.86, metalness: 0.08
    });
    const matIngot = makeMat('mat_purifier_ingot', 'metal_hardware', {
        color: '#D8E2EC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_purifier_glass', 'glass_clear', {
        color: '#9ADBF5', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_purifier_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_purifier_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('PURITY 98.4%', 28, 62, w - 56);
        const bars = [0.45, 0.72, 0.88, 0.64, 0.92];
        for (let i = 0; i < bars.length; i++) {
            const bh = bars[i] * 86;
            ctx2d.fillStyle = i === 4 ? '#3FB950' : glowHex;
            ctx2d.fillRect(30 + i * 40, h - 32 - bh, 26, bh);
        }
    }, {
        width: 256, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_purifier_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#F2EFE9';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#252A32';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#D94336';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.35, -Math.PI * 0.25, Math.PI * 0.18);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#1E242B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + w * 0.26, cy - h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#252A32';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + 54, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65
    });

    const matHazard = makeCanvasDecal('mat_purifier_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E5A923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1F242B';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 24, 0);
            ctx2d.lineTo(x + 24 - h * 0.7, h);
            ctx2d.lineTo(x - h * 0.7, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
    }, { width: 256, height: 64, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.smelter_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_purifier_body) matByName.mat_purifier_body.color.set(p.body);
        if (matByName.mat_purifier_drum) matByName.mat_purifier_drum.color.set(p.drum);
        if (matByName.mat_purifier_iron) matByName.mat_purifier_iron.color.set(p.iron);
        if (matByName.mat_purifier_brass) matByName.mat_purifier_brass.color.set(p.brass);
        if (matByName.mat_purifier_brass_trim) matByName.mat_purifier_brass_trim.color.set(p.brass);
        if (matByName.mat_purifier_concrete) matByName.mat_purifier_concrete.color.set(p.concrete);
        if (matByName.mat_purifier_glow) {
            matByName.mat_purifier_glow.color.set(g);
            setDayEmissive(matByName.mat_purifier_glow, g, 0.32);
            setNightEmissive(matByName.mat_purifier_glow, g, 1.55);
        }
    });

    // 1. Foundation Plinth, Inset Steel Skid Deck & Corner Anchor Bolts
    const baseSlab = markNamedPart(makeMesh(
        'purifier_concrete_base',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.5),
        matConcrete
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const steelDeck = markNamedPart(makeMesh(
        'purifier_steel_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, L.deckH, L.baseD - 0.14 * S, 0.018 * S, 2, 2.55)),
        matIron
    ));
    steelDeck.position.set(0, L.baseH + L.deckH * 0.5, 0);
    animGroup.add(steelDeck);

    mountSurfaceDecal('purifier_front_hazard', baseSlab, matHazard, [0.96 * S, 0.11 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const boltGeo = makeRoundedBox(0.065 * S, 0.042 * S, 0.065 * S, 0.012 * S, 1, 2.6);
    const padGeo = makeRoundedBox(0.16 * S, 0.032 * S, 0.16 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`purifier_anchor_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.42), L.deckTopY + 0.012 * S, sz * (L.baseD * 0.40));
            const bolt = makeMesh(`purifier_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrassStatic);
            bolt.position.set(sx * (L.baseW * 0.42), L.deckTopY + 0.036 * S, sz * (L.baseD * 0.40));
            animGroup.add(pad, bolt);
        }
    }
    boltGeo.dispose();
    padGeo.dispose();

    // 2. Drum Support Cradles (Embedded into Steel Deck & Drum Collar)
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.30 * S, 0.16 * S, 0.025 * S, 2, 2.5));
    for (const [idx, cz] of [L.drumZ - 0.24 * S, L.drumZ + 0.24 * S].entries()) {
        const cradle = markNamedPart(makeMesh(`purifier_drum_cradle_${idx === 0 ? 'rear' : 'front'}`, cradleGeo, matIron));
        cradle.position.set(0, L.deckTopY + 0.14 * S, cz);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    // 3. Central Rotary Purifier Drum & Drive Gear (gear_pivot, Z-Axis Spin)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.drumY, L.drumZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const halfDrum = L.drumLen * 0.5;
    const drumProfile = [
        [0, -halfDrum],
        [L.rDrum * 0.84, -halfDrum],
        [L.rDrum * 1.06, -halfDrum + 0.05 * S],
        [L.rDrum * 1.06, -halfDrum + 0.12 * S],
        [L.rDrum, -halfDrum + 0.14 * S],
        [L.rDrum, halfDrum - 0.14 * S],
        [L.rDrum * 1.06, halfDrum - 0.12 * S],
        [L.rDrum * 1.06, halfDrum - 0.05 * S],
        [L.rDrum * 0.84, halfDrum],
        [0, halfDrum]
    ];
    const drumGeo = makeLatheProfile(drumProfile, 22);
    drumGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('purifier_rotary_drum', drumGeo, matDrumSpin)));
    drumGeo.dispose();

    const sightCoreGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rDrum + 0.010 * S, -0.045 * S],
        [L.rDrum + 0.010 * S, 0.045 * S], [0, 0.045 * S]
    ], 20);
    sightCoreGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('purifier_core_ring', sightCoreGeo, matGlow, false));
    sightCoreGeo.dispose();

    const sightGlassGeo = makeLatheProfile([
        [0, -0.065 * S], [L.rDrum + 0.020 * S, -0.065 * S],
        [L.rDrum + 0.020 * S, 0.065 * S], [0, 0.065 * S]
    ], 20);
    sightGlassGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('purifier_sight_glass', sightGlassGeo, matGlass, false));
    sightGlassGeo.dispose();

    const ribGeo = makeRoundedBox(0.036 * S, 0.036 * S, L.drumLen * 0.72, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const rib = makeMesh(`purifier_drum_rib_${i + 1}`, ribGeo, matBrassSpin);
        rib.position.set(Math.cos(ang) * (L.rDrum + 0.006 * S), Math.sin(ang) * (L.rDrum + 0.006 * S), 0);
        rib.rotation.z = ang;
        gearPivot.add(rib);
    }
    ribGeo.dispose();

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(drumTeeth, L.rGear, L.rGear * 0.80, 0.46),
        0.095 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const frontGear = markNamedPart(makeMesh('purifier_drive_gear', cogGeo, matBrassSpin));
    frontGear.position.set(0, 0, halfDrum - 0.06 * S);
    gearPivot.add(frontGear);
    cogGeo.dispose();

    const hubCapGeo = makeLatheProfile([
        [0, -0.02 * S], [0.13 * S, -0.02 * S], [0.11 * S, 0.07 * S], [0, 0.08 * S]
    ], 14);
    hubCapGeo.rotateX(Math.PI * 0.5);
    const frontHub = makeMesh('purifier_gear_hub', hubCapGeo, matIron);
    frontHub.position.set(0, 0, halfDrum + 0.01 * S);
    gearPivot.add(frontHub);
    hubCapGeo.dispose();

    // 4. Rear Heat-Exchanger Cabinet, Cooling Fins, Pipe Flanges & Status Beacon
    const rearCab = markNamedPart(makeMesh(
        'purifier_rear_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.78 * S, 0.44 * S, 0.035 * S, 2, 2.55)),
        matBody
    ));
    rearCab.position.set(0, L.deckTopY + 0.38 * S, -0.46 * S);
    animGroup.add(rearCab);

    const rearGrille = makeMesh(
        'purifier_rear_vent_grille',
        makeRecessedPanel(0.56 * S, 0.38 * S, 0.05 * S, 0.035 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' }),
        matIron
    );
    rearGrille.position.set(0, L.deckTopY + 0.40 * S, -0.685 * S);
    animGroup.add(rearGrille);

    const finGeo = makeRoundedBox(0.46 * S, 0.026 * S, 0.038 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`purifier_rear_fin_${f + 1}`, finGeo, matBrassStatic);
        fin.position.set(0, L.deckTopY + 0.27 * S + f * 0.085 * S, -0.70 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const beaconBase = makeMesh(
        'purifier_beacon_base',
        makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.045 * S], [0.062 * S, 0.07 * S], [0, 0.07 * S]], 12),
        matIron
    );
    beaconBase.position.set(-0.26 * S, L.deckTopY + 0.76 * S, -0.46 * S);
    const beaconDome = markNamedPart(makeMesh('purifier_status_beacon', new THREE.SphereGeometry(0.068 * S, 12, 10), matGlow, false));
    beaconDome.position.set(-0.26 * S, L.deckTopY + 0.84 * S, -0.46 * S);
    animGroup.add(beaconBase, beaconDome);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S],
        [0.125 * S, 0.04 * S], [0.125 * S, 0.20 * S],
        [0.095 * S, 0.20 * S], [0, 0.20 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`purifier_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.45 * S, L.portY, L.portZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 5. Raw Ore Intake Hopper & Mineral Chunks (Left-Rear Asymmetric Mass)
    const hopperBody = markNamedPart(makeMesh(
        'purifier_ore_hopper',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.42 * S, 0.56 * S, 0.03 * S, { segments: 2, smoothness: 2.5, taper: 1.38 })),
        matBody
    ));
    hopperBody.position.set(L.hopperX, L.hopperY, L.hopperZ);
    animGroup.add(hopperBody);

    const hopperRim = makeMesh(
        'purifier_hopper_rim',
        makeRoundedBox(0.80 * S, 0.065 * S, 0.80 * S, 0.018 * S, 2, 2.5),
        matIron
    );
    hopperRim.position.set(L.hopperX, L.hopperY + 0.21 * S, L.hopperZ);
    animGroup.add(hopperRim);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `purifier_hopper_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [L.hopperX + sx * 0.25 * S, L.deckTopY - 0.01 * S, L.hopperZ + sz * 0.25 * S],
                [L.hopperX + sx * 0.20 * S, L.hopperY - 0.16 * S, L.hopperZ + sz * 0.20 * S],
                0.032 * S, matIron, { parent: animGroup }
            );
        }
    }

    const feedChute = markNamedPart(makeMesh(
        'purifier_feed_chute',
        makeRoundedBox(0.46 * S, 0.16 * S, 0.24 * S, 0.02 * S, 2, 2.5),
        matIron
    ));
    feedChute.position.set(-0.42 * S, L.drumY + 0.06 * S, L.hopperZ + 0.10 * S);
    feedChute.rotation.z = -0.34;
    animGroup.add(feedChute);

    const oreOffsets = [
        [-0.14, 0.25, -0.10, 0.12],
        [0.12, 0.27, -0.06, 0.13],
        [-0.02, 0.29, 0.11, 0.11],
        [0.15, 0.24, 0.13, 0.09],
        [-0.16, 0.24, 0.12, 0.10]
    ];
    for (let i = 0; i < oreOffsets.length; i++) {
        const [ox, oy, oz, rad] = oreOffsets[i];
        const oreGeo = makeFaceted(makeSmoothBlob(rad * S, { wSeg: 8, hSeg: 6, amp: 0.24, freq: 2.2, seed: 41 + i * 17 }));
        const chunk = makeMesh(`purifier_raw_ore_${i + 1}`, oreGeo, i === 1 ? matGlow : matOre);
        chunk.position.set(L.hopperX + ox * S, L.hopperY + oy * S, L.hopperZ + oz * S);
        chunk.rotation.set((rand() - 0.5) * 0.6, rand() * Math.PI, (rand() - 0.5) * 0.6);
        animGroup.add(chunk);
        oreGeo.dispose();
    }

    // 6. Control Console, Telemetry Screen & Circular Pressure Gauge (Front-Left)
    const consoleCab = markNamedPart(makeMesh(
        'purifier_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.62 * S, 0.30 * S, 0.028 * S, 2, 2.55)),
        matIron
    ));
    consoleCab.position.set(L.consoleX, L.deckTopY + 0.30 * S, L.consoleZ);
    animGroup.add(consoleCab);

    const screenBezel = makeMesh(
        'purifier_screen_bezel',
        makeRecessedPanel(0.32 * S, 0.22 * S, 0.05 * S, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }),
        matBody
    );
    screenBezel.position.set(L.consoleX, L.deckTopY + 0.42 * S, L.consoleZ + 0.155 * S);
    animGroup.add(screenBezel);

    mountSurfaceDecal('purifier_telemetry_screen', screenBezel, matScreen, [0.25 * S, 0.16 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const gaugeGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rGauge * 1.12, -0.045 * S],
        [L.rGauge * 1.12, 0.035 * S], [L.rGauge, 0.045 * S],
        [0, 0.045 * S]
    ], 18);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('purifier_pressure_gauge_body', gaugeGeo, matBrassStatic));
    gaugeHousing.position.set(L.consoleX, L.deckTopY + 0.70 * S, L.consoleZ);
    animGroup.add(gaugeHousing);
    gaugeGeo.dispose();

    makeStrutBetween(
        'purifier_gauge_stem',
        [L.consoleX, L.deckTopY + 0.58 * S, L.consoleZ],
        [L.consoleX, L.deckTopY + 0.65 * S, L.consoleZ],
        0.024 * S, matIron, { parent: animGroup }
    );

    mountSurfaceDecal('purifier_pressure_gauge_dial', gaugeHousing, matGauge, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 7. Purified Output Tray & Ingots (Front Center-Right)
    const outputTray = markNamedPart(makeMesh(
        'purifier_output_tray',
        makeRecessedPanel(0.42 * S, 0.14 * S, 0.34 * S, 0.035 * S, 0.08 * S, 0.012 * S, { upAxis: '+y' }),
        matIron
    ));
    outputTray.position.set(0.18 * S, L.deckTopY + 0.07 * S, 0.52 * S);
    animGroup.add(outputTray);

    const ingotGeo = makeRoundedBox(0.11 * S, 0.042 * S, 0.065 * S, 0.008 * S, { segments: 1, smoothness: 2.5, taper: 0.76 });
    const ingotPos = [
        [0.10, 0.105, 0.48],
        [0.24, 0.105, 0.49],
        [0.17, 0.105, 0.57],
        [0.17, 0.142, 0.52]
    ];
    for (let i = 0; i < ingotPos.length; i++) {
        const [ix, iy, iz] = ingotPos[i];
        const ingot = makeMesh(`purifier_ingot_${i + 1}`, ingotGeo, matIngot);
        ingot.position.set(ix * S, L.deckTopY + iy * S, iz * S);
        ingot.rotation.y = (i % 2 === 0 ? 0.12 : -0.18);
        animGroup.add(ingot);
    }
    ingotGeo.dispose();

    // 8. Optional Cyclone Dust-Separator Tower & Overhead Transfer Duct (+X Asymmetric Focal)
    let cycloneBody = null;
    if (L.hasCycloneTower) {
        const cycProfile = [
            [0, 0.24 * S],
            [0.06 * S, 0.24 * S],
            [L.rCyclone, 0.64 * S],
            [L.rCyclone, 1.12 * S],
            [L.rCyclone * 1.10, 1.15 * S],
            [L.rCyclone * 1.10, 1.21 * S],
            [0.11 * S, 1.26 * S],
            [0.11 * S, 1.54 * S],
            [0.14 * S, 1.56 * S],
            [0, 1.56 * S]
        ];
        const cycGeo = makeLatheProfile(cycProfile, 18);
        cycloneBody = markNamedPart(makeMesh('purifier_cyclone_tower', cycGeo, matBody));
        cycloneBody.position.set(L.cycloneX, L.deckTopY, L.cycloneZ);
        animGroup.add(cycloneBody);
        cycGeo.dispose();

        const cowlGeo = makeLatheProfile([
            [0, 0], [0.19 * S, 0], [0.15 * S, 0.055 * S], [0, 0.08 * S]
        ], 16);
        const cowl = makeMesh('purifier_exhaust_cowl', cowlGeo, matIron);
        cowl.position.set(L.cycloneX, L.deckTopY + 1.64 * S, L.cycloneZ);
        animGroup.add(cowl);
        cowlGeo.dispose();

        for (let k = 0; k < 3; k++) {
            const a = (k * Math.PI * 2) / 3 + 0.35;
            makeStrutBetween(
                `purifier_cyclone_leg_${k + 1}`,
                [L.cycloneX + Math.cos(a) * 0.24 * S, L.deckTopY - 0.01 * S, L.cycloneZ + Math.sin(a) * 0.24 * S],
                [L.cycloneX + Math.cos(a) * 0.19 * S, L.deckTopY + 0.72 * S, L.cycloneZ + Math.sin(a) * 0.19 * S],
                0.028 * S, matIron, { parent: animGroup }
            );
            makeStrutBetween(
                `purifier_cowl_post_${k + 1}`,
                [L.cycloneX + Math.cos(a) * 0.10 * S, L.deckTopY + 1.52 * S, L.cycloneZ + Math.sin(a) * 0.10 * S],
                [L.cycloneX + Math.cos(a) * 0.12 * S, L.deckTopY + 1.66 * S, L.cycloneZ + Math.sin(a) * 0.12 * S],
                0.012 * S, matBrassStatic, { parent: animGroup }
            );
        }

        const ductPts = [
            [0.24 * S, L.deckTopY + 0.72 * S, -0.44 * S],
            [0.34 * S, L.deckTopY + 1.12 * S, -0.36 * S],
            [0.56 * S, L.deckTopY + 1.18 * S, -0.26 * S],
            [L.cycloneX - 0.14 * S, L.deckTopY + 1.02 * S, L.cycloneZ]
        ];
        const ductGeo = makeTaperedTube(ductPts, [0.078 * S, 0.072 * S, 0.072 * S, 0.078 * S], 18, 12);
        animGroup.add(markNamedPart(makeMesh('purifier_transfer_duct', ductGeo, matIron)));
        ductGeo.dispose();
    }

    // 9. Optional Pressure Manifold Valve Wheel (rotor_pivot, Z-Axis Spin)
    if (L.hasValveWheel) {
        const manifoldBlock = makeMesh(
            'purifier_valve_manifold',
            makeRoundedBox(0.24 * S, 0.44 * S, 0.22 * S, 0.022 * S, 2, 2.5),
            matIron
        );
        manifoldBlock.position.set(L.valveX, L.deckTopY + 0.21 * S, L.valveZ - 0.12 * S);
        animGroup.add(manifoldBlock);

        makeStrutBetween(
            'purifier_valve_stem',
            [L.valveX, L.valveY, L.valveZ - 0.12 * S],
            [L.valveX, L.valveY, L.valveZ],
            0.032 * S, matIron, { parent: animGroup }
        );

        const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.valveX, L.valveY, L.valveZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 16);
        valvePivot.add(makeMesh('purifier_valve_rim', rimGeo, matBrassSpin));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.92, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5);
        const sp1 = makeMesh('purifier_valve_spoke_1', spokeGeo, matIron);
        const sp2 = makeMesh('purifier_valve_spoke_2', spokeGeo, matIron);
        sp2.rotation.z = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();

        const vHubGeo = makeLatheProfile([[0, -0.028 * S], [0.042 * S, -0.028 * S], [0.042 * S, 0.028 * S], [0, 0.028 * S]], 10);
        vHubGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('purifier_valve_hub', vHubGeo, matBrassSpin));
        vHubGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.65 * S, L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.65 * S, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseSlab, steelDeck], { name: 'col_purifier_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([gearPivot, rearCab, hopperBody], { name: 'col_purifier_core', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (cycloneBody) {
        addAutoCollider(cycloneBody, { name: 'col_purifier_cyclone', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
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