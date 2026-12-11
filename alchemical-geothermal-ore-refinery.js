// Asset: alchemical_geothermal_ore_refinery | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Align: bottom-only
// Blueprint: Geothermal basalt plinth, riveted cast-iron crucible, Z-axis crusher gear, Y-axis turbine, alembic condenser & ore hopper

export const meta = {
    id: 'alchemical_geothermal_ore_refinery',
    name: 'Alchemical Geothermal Ore Refinery',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'alchemical_refinery', 'geothermal_core'],
    sceneTags: ['steampunk', 'alchemical', 'geothermal', 'refinery', 'machinery', 'turbine', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_obsidian', options: ['brass_obsidian', 'copper_verdigris', 'aether_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gearTeeth: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasCondenserTower: { type: 'boolean', group: 'structure', default: true },
        hasOreHopper: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Brass & Obsidian Hero',
            values: { colorway: 'brass_obsidian', accentColor: '', gearTeeth: 12, hasCondenserTower: true, hasOreHopper: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Core Furnace',
            values: { colorway: 'aether_iron', accentColor: '', gearTeeth: 8, hasCondenserTower: false, hasOreHopper: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Verdigris Complex',
            values: { colorway: 'copper_verdigris', accentColor: '', gearTeeth: 16, hasCondenserTower: true, hasOreHopper: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Geothermal Surge',
            values: { colorway: 'brass_obsidian', accentColor: '#00E5FF', gearTeeth: 12, hasCondenserTower: true, hasOreHopper: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Alembic Distiller Rig',
            values: { colorway: 'copper_verdigris', accentColor: '#FF3B6B', gearTeeth: 14, hasCondenserTower: true, hasOreHopper: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['steampunk_aether_boiler', 'geothermal_bore_drill', 'alchemical_slag_cart', 'brass_pressure_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_obsidian', 'copper_verdigris', 'aether_iron'], 'brass_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gearTeeth = clampInt(options.gearTeeth, 8, 16, 12);
    const hasCondenserTower = options.hasCondenserTower !== undefined ? Boolean(options.hasCondenserTower) : true;
    const hasOreHopper = options.hasOreHopper !== undefined ? Boolean(options.hasOreHopper) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, gearTeeth, hasCondenserTower, hasOreHopper, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brass_obsidian: {
            base: '#2B2F38', iron: '#3A414A', brass: '#D4A24C', copper: '#B86B43',
            ore: '#4A4E59', glass: '#8FD3F4', glow: '#FF9E2C'
        },
        copper_verdigris: {
            base: '#31393B', iron: '#3D5452', brass: '#CFA052', copper: '#C47448',
            ore: '#455452', glass: '#9CE3D8', glow: '#38E8B0'
        },
        aether_iron: {
            base: '#252933', iron: '#4B5563', brass: '#B8C4D0', copper: '#7E8C9E',
            ore: '#3B4252', glass: '#A2D9FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brass_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gearTeeth,
        hasCondenserTower,
        hasOreHopper,
        baseW: 1.76 * S,
        baseH: 0.20 * S,
        baseD: 1.18 * S,
        deckW: 1.54 * S,
        deckH: 0.08 * S,
        deckD: 0.98 * S,
        deckTopY: 0.28 * S,
        rFurnace: 0.38 * S,
        furnaceH: 1.06 * S,
        furnaceZ: -0.04 * S,
        gearAxleY: 0.56 * S,
        gearAxleZ: 0.44 * S,
        rGear: 0.32 * S,
        rotorY: 1.48 * S,
        rRotor: 0.34 * S,
        condenserX: 0.64 * S,
        rAlembic: 0.16 * S,
        hopperX: -0.64 * S,
        rValve: 0.14 * S,
        rGauge: 0.105 * S,
        portY: 0.44 * S,
        portX: 0.84 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_refinery_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matIron = makeMat('mat_refinery_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_refinery_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrassGear = makeMat('mat_refinery_brass_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matCopper = makeMat('mat_refinery_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCopperRotor = makeMat('mat_refinery_copper_rotor', 'metal_hardware', {
        color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matValveMetal = makeMat('mat_refinery_valve', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matOre = makeMat('mat_refinery_ore', 'stone_mineral', {
        color: pal.ore, roughness: 0.84, metalness: 0.08
    });
    const matGlass = makeMat('mat_refinery_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matCoreGlow = makeMat('mat_refinery_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_refinery_base) matByName.mat_refinery_base.color.set(p.base);
        if (matByName.mat_refinery_iron) matByName.mat_refinery_iron.color.set(p.iron);
        if (matByName.mat_refinery_brass) matByName.mat_refinery_brass.color.set(p.brass);
        if (matByName.mat_refinery_brass_gear) matByName.mat_refinery_brass_gear.color.set(p.brass);
        if (matByName.mat_refinery_copper) matByName.mat_refinery_copper.color.set(p.copper);
        if (matByName.mat_refinery_copper_rotor) matByName.mat_refinery_copper_rotor.color.set(p.copper);
        if (matByName.mat_refinery_valve) matByName.mat_refinery_valve.color.set(p.brass);
        if (matByName.mat_refinery_ore) matByName.mat_refinery_ore.color.set(p.ore);
        if (matByName.mat_refinery_glass) matByName.mat_refinery_glass.color.set(p.glass);
        if (matByName.mat_refinery_core_glow) {
            matByName.mat_refinery_core_glow.color.set(g);
            setDayEmissive(matByName.mat_refinery_core_glow, g, 0.35);
            setNightEmissive(matByName.mat_refinery_core_glow, g, 1.55);
        }
    });

    // 1. Stepped Geothermal Basalt Plinth & Upper Mounting Deck
    const basePlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth));
    const basePlinth = markNamedPart(makeMesh('refinery_basalt_plinth', basePlinthGeo, matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const subDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.024 * S, 2, L.smooth));
    const subDeck = markNamedPart(makeMesh('refinery_iron_deck', subDeckGeo, matIron));
    subDeck.position.set(0, L.baseH + L.deckH * 0.5 - 0.008 * S, 0);
    animGroup.add(subDeck);
    subDeckGeo.dispose();

    const boltGeo = makeRoundedBox(0.064 * S, 0.042 * S, 0.064 * S, 0.012 * S, 1, 2.5);
    const padGeo = makeRoundedBox(0.14 * S, 0.036 * S, 0.14 * S, 0.010 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`refinery_corner_pad_${tag}`, padGeo, matIron);
            pad.position.set(sx * (L.baseW * 0.43), L.baseH + 0.010 * S, sz * (L.baseD * 0.41));
            const bolt = makeMesh(`refinery_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.042 * S, sz * (L.baseD * 0.41));
            animGroup.add(pad, bolt);
        }
    }
    boltGeo.dispose();
    padGeo.dispose();

    const ventFrameGeo = makeRoundedBox(0.24 * S, 0.08 * S, 0.05 * S, 0.010 * S, 1, 2.4);
    const ventCoreGeo = makeRoundedBox(0.16 * S, 0.038 * S, 0.036 * S, 0.006 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const ventFrame = makeMesh(`refinery_magma_vent_frame_${sx > 0 ? 'l' : 'r'}`, ventFrameGeo, matIron);
        ventFrame.position.set(sx * 0.52 * S, L.baseH * 0.52, L.baseD * 0.5 - 0.008 * S);
        const ventGlow = makeMesh(`refinery_magma_vent_glow_${sx > 0 ? 'l' : 'r'}`, ventCoreGeo, matCoreGlow, false);
        ventGlow.position.set(sx * 0.52 * S, L.baseH * 0.52, L.baseD * 0.5 + 0.008 * S);
        animGroup.add(ventFrame, ventGlow);
    }
    ventFrameGeo.dispose();
    ventCoreGeo.dispose();

    // Front hazard nameplate decal on unobstructed plinth face
    const matFrontPlate = makeCanvasDecal('mat_refinery_front_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = 0; i < 4; i++) {
            ctx2d.fillRect(16 + i * 22, 16, 12, h - 32);
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('GEO-ALCH 09', 112, h * 0.52, w - 128);
    }, { width: 256, height: 128, transparent: false, roughness: 0.35, metalness: 0.45 });
    mountSurfaceDecal('refinery_front_nameplate', basePlinth, matFrontPlate, [0.46 * S, 0.12 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Central Riveted Cast-Iron Crucible Furnace & Brass Bands
    const furnacePts = [
        [0, 0],
        [L.rFurnace * 1.08, 0],
        [L.rFurnace * 1.08, 0.10 * S],
        [L.rFurnace, 0.14 * S],
        [L.rFurnace * 1.03, 0.52 * S],
        [L.rFurnace * 0.96, 0.92 * S],
        [L.rFurnace * 0.80, 1.04 * S],
        [L.rFurnace * 0.42, 1.14 * S],
        [L.rFurnace * 0.42, 1.20 * S],
        [0, 1.20 * S]
    ];
    const furnaceGeo = bakeConvexEdgeHighlight(makeLatheProfile(furnacePts, 20));
    const furnaceMesh = markNamedPart(makeMesh('refinery_crucible_furnace', furnaceGeo, matIron));
    furnaceMesh.position.set(0, L.deckTopY - 0.02 * S, L.furnaceZ);
    animGroup.add(furnaceMesh);
    furnaceGeo.dispose();

    const bandYOffsets = [0.22 * S, 0.58 * S, 0.92 * S];
    for (let i = 0; i < bandYOffsets.length; i++) {
        const rBand = (i === 2 ? L.rFurnace * 0.99 : L.rFurnace * 1.045);
        const bandGeo = new THREE.TorusGeometry(rBand, 0.024 * S, 8, 22);
        bandGeo.rotateX(Math.PI * 0.5);
        const band = makeMesh(`refinery_brass_band_${i + 1}`, bandGeo, matBrass);
        band.position.set(0, L.deckTopY + bandYOffsets[i], L.furnaceZ);
        animGroup.add(band);
        bandGeo.dispose();
    }

    // Front Gearbox Housing (supports Z-axis crusher drive gear)
    const gearboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.40 * S, 0.34 * S, 0.032 * S, 2, L.smooth));
    const gearbox = markNamedPart(makeMesh('refinery_front_gearbox', gearboxGeo, matIron));
    gearbox.position.set(0, L.gearAxleY - 0.04 * S, 0.24 * S);
    animGroup.add(gearbox);
    gearboxGeo.dispose();

    // Front Molten Alchemical Core Recessed Viewport + Energy Core Pivot
    const viewHousingGeo = makeRecessedPanel(0.30 * S, 0.26 * S, 0.14 * S, 0.036 * S, 0.072 * S, 0.012 * S, { face: '+z' });
    const viewHousing = markNamedPart(makeMesh('refinery_core_viewport_frame', viewHousingGeo, matBrass));
    viewHousing.position.set(0, 1.06 * S, 0.34 * S);
    animGroup.add(viewHousing);
    viewHousingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 1.06 * S, 0.35 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
    }));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const crystalMesh = makeMesh('refinery_alchemical_core_crystal', crystalGeo, matCoreGlow, false);
    crystalMesh.scale.set(0.85, 1.25, 0.85);
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const viewGlassGeo = makeRoundedBox(0.22 * S, 0.18 * S, 0.016 * S, 0.004 * S, 1, 2.2);
    const viewGlass = makeMesh('refinery_core_viewport_glass', viewGlassGeo, matGlass, false);
    viewGlass.position.set(0, 1.06 * S, 0.402 * S);
    animGroup.add(viewGlass);
    viewGlassGeo.dispose();

    // Front Circular Pressure Gauge (upper right shoulder, unobstructed)
    const gaugeBodyPts = [
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge, 0.05 * S],
        [L.rGauge * 0.92, 0.075 * S],
        [0, 0.075 * S]
    ];
    const gaugeBodyGeo = makeLatheProfile(gaugeBodyPts, 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('refinery_pressure_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(0.26 * S, 1.12 * S, 0.30 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.94, 0.013 * S, 8, 18);
    const gaugeRim = makeMesh('refinery_pressure_gauge_rim', gaugeRimGeo, matCopper);
    gaugeRim.position.set(0.26 * S, 1.12 * S, 0.376 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_refinery_pressure_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#F7F1E1';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#2A2F38';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r - 20, -Math.PI * 0.35, Math.PI * 0.15); ctx2d.stroke();
        ctx2d.strokeStyle = '#2A2F38';
        ctx2d.lineWidth = 5;
        for (let a = 0; a < 9; a++) {
            const ang = Math.PI * 0.75 + (a / 8) * Math.PI * 1.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * (r - 28), cy + Math.sin(ang) * (r - 28));
            ctx2d.lineTo(cx + Math.cos(ang) * (r - 12), cy + Math.sin(ang) * (r - 12));
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.58, cy - r * 0.38); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('refinery_pressure_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.68, L.rGauge * 1.68], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Rear Heat-Exchanger Boiler Jacket & Geothermal Riser Pipes (back_34 Polish)
    const rearJacketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.78 * S, 0.24 * S, 0.030 * S, 2, L.smooth));
    const rearJacket = markNamedPart(makeMesh('refinery_rear_heat_exchanger', rearJacketGeo, matIron));
    rearJacket.position.set(0, L.deckTopY + 0.44 * S, -0.38 * S);
    animGroup.add(rearJacket);
    rearJacketGeo.dispose();

    const finGeo = makeRoundedBox(0.46 * S, 0.028 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`refinery_rear_cooling_fin_${f + 1}`, finGeo, matCopper);
        fin.position.set(0, L.deckTopY + 0.18 * S + f * 0.14 * S, -0.50 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sx of [-1, 1]) {
        const riserPts = [
            [sx * 0.28 * S, L.deckTopY - 0.02 * S, -0.34 * S],
            [sx * 0.34 * S, L.deckTopY + 0.26 * S, -0.44 * S],
            [sx * 0.32 * S, L.deckTopY + 0.68 * S, -0.42 * S],
            [sx * 0.20 * S, L.deckTopY + 0.88 * S, -0.24 * S]
        ];
        const riserGeo = makeTaperedTube(riserPts, [0.036 * S, 0.034 * S, 0.034 * S, 0.032 * S], 14, 10);
        animGroup.add(makeMesh(`refinery_rear_riser_pipe_${sx > 0 ? 'l' : 'r'}`, riserGeo, matBrass));
        riserGeo.dispose();
    }

    const matRearPlate = makeCanvasDecal('mat_refinery_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B86B43';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HIGH THERMAL', w * 0.5, h * 0.38, w - 28);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('PRESSURE VENT', w * 0.5, h * 0.68, w - 28);
    }, { width: 256, height: 128, transparent: false, roughness: 0.40, metalness: 0.42 });
    mountSurfaceDecal('refinery_rear_warning_plate', rearJacket, matRearPlate, [0.34 * S, 0.14 * S], {
        face: '-z', offsetUV: [0, 0.24 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 4. Rotary Mechanism A: Front Z-Axis Primary Crusher Drive Gear (radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gearAxleY, L.gearAxleZ], {
        role: 'crusher_gear', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.gearTeeth, L.rGear, L.rGear * 0.78, 0.46),
        0.095 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('refinery_primary_gear', cogGeo, matBrassGear)));
    cogGeo.dispose();

    const gearHubPts = [
        [0, -0.075 * S], [0.11 * S, -0.075 * S], [0.11 * S, 0.068 * S],
        [0.075 * S, 0.088 * S], [0, 0.088 * S]
    ];
    const gearHubGeo = makeLatheProfile(gearHubPts, 14);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('refinery_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    const gearPinGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.11 * S, 8);
    gearPinGeo.rotateX(Math.PI * 0.5);
    for (let p = 0; p < 4; p++) {
        const ang = (p * Math.PI) * 0.5 + Math.PI * 0.25;
        const pin = makeMesh(`refinery_gear_bolt_${p + 1}`, gearPinGeo, matCopper);
        pin.position.set(Math.cos(ang) * L.rGear * 0.54, Math.sin(ang) * L.rGear * 0.54, 0.01 * S);
        gearPivot.add(pin);
    }
    gearPinGeo.dispose();

    // 5. Rotary Mechanism B: Top Y-Axis Geothermal Steam Turbine Flywheel (radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, L.furnaceZ], {
        role: 'turbine_rotor', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorRimGeo = new THREE.TorusGeometry(L.rRotor, 0.030 * S, 10, 24);
    rotorRimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('refinery_turbine_rim', rotorRimGeo, matCopperRotor)));
    rotorRimGeo.dispose();

    const rotorCapPts = [
        [0, -0.04 * S], [0.10 * S, -0.04 * S], [0.10 * S, 0.05 * S],
        [0.06 * S, 0.11 * S], [0, 0.13 * S]
    ];
    const rotorCapGeo = makeLatheProfile(rotorCapPts, 14);
    rotorPivot.add(makeMesh('refinery_turbine_cap', rotorCapGeo, matBrass));
    rotorCapGeo.dispose();

    const bladeGeo = makeRoundedBox(L.rRotor * 0.84, 0.024 * S, 0.088 * S, 0.008 * S, 1, 2.4);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`refinery_turbine_blade_${b + 1}`, bladeGeo, matCopperRotor);
        blade.position.set(Math.cos(ang) * L.rRotor * 0.52, 0, Math.sin(ang) * L.rRotor * 0.52);
        blade.rotation.set(0.32, -ang, 0);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 6. Standard Flanged Side Pipe Couplings (port_a & port_b)
    const flangePts = [
        [0, 0], [0.145 * S, 0], [0.145 * S, 0.036 * S],
        [0.105 * S, 0.036 * S], [0.105 * S, 0.17 * S], [0, 0.17 * S]
    ];
    const flangeGeo = makeLatheProfile(flangePts, 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const port = makeMesh(`refinery_pipe_port_${tag}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.portX - 0.16 * S), L.portY, L.furnaceZ);
        animGroup.add(port);
        const bridge = makeStrutBetween(
            `refinery_port_bridge_${tag}`,
            [sgn * (L.rFurnace * 0.85), L.portY, L.furnaceZ],
            [sgn * (L.portX - 0.14 * S), L.portY, L.furnaceZ],
            0.072 * S, matBrass, { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
        );
        void bridge;
    }
    flangeGeo.dispose();

    // 7. Hero Asymmetry A: Right-Side (+X) Alchemical Alembic Condenser Tower & Stack
    let condenserTopPos = [0, L.rotorY + 0.14 * S, L.furnaceZ];
    if (L.hasCondenserTower) {
        const pedGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.20 * S, 0.18 * S], [0.23 * S, 0.22 * S], [0, 0.22 * S]
        ], 14);
        const ped = markNamedPart(makeMesh('refinery_condenser_pedestal', pedGeo, matIron));
        ped.position.set(L.condenserX, L.deckTopY - 0.015 * S, L.furnaceZ);
        animGroup.add(ped);
        pedGeo.dispose();

        const liquidGeo = makeLatheProfile([
            [0, 0], [L.rAlembic * 0.72, 0], [L.rAlembic * 0.78, 0.18 * S],
            [L.rAlembic * 0.68, 0.34 * S], [0, 0.36 * S]
        ], 14);
        const liquid = makeMesh('refinery_alembic_distillate', liquidGeo, matCoreGlow, false);
        liquid.position.set(L.condenserX, L.deckTopY + 0.21 * S, L.furnaceZ);
        animGroup.add(liquid);
        liquidGeo.dispose();

        const glassGeo = makeLatheProfile([
            [0, 0], [L.rAlembic * 0.94, 0], [L.rAlembic, 0.22 * S],
            [L.rAlembic * 0.92, 0.44 * S], [L.rAlembic * 0.64, 0.50 * S], [0, 0.50 * S]
        ], 18);
        const glassChamber = markNamedPart(makeMesh('refinery_alembic_glass_chamber', glassGeo, matGlass, false));
        glassChamber.position.set(L.condenserX, L.deckTopY + 0.20 * S, L.furnaceZ);
        animGroup.add(glassChamber);
        glassGeo.dispose();

        const coilGeo = wrapRibbonOnSurface(L.rAlembic + 0.020 * S, 0, 0.42 * S, {
            turns: 4.5, samples: 44, thickness: 0.016 * S, width: 0.016 * S, profile: 'round'
        });
        const coilMesh = makeMesh('refinery_condenser_copper_coil', coilGeo, matCopper);
        coilMesh.position.set(L.condenserX, L.deckTopY + 0.23 * S, L.furnaceZ);
        animGroup.add(coilMesh);
        coilGeo.dispose();

        const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rAlembic * 1.06, 0], [L.rAlembic * 1.04, 0.05 * S],
            [L.rAlembic * 0.78, 0.17 * S], [0.088 * S, 0.22 * S],
            [0.088 * S, 0.62 * S], [0.125 * S, 0.66 * S], [0.115 * S, 0.72 * S], [0, 0.72 * S]
        ], 16));
        const dome = markNamedPart(makeMesh('refinery_condenser_dome_stack', domeGeo, matCopper));
        dome.position.set(L.condenserX, L.deckTopY + 0.68 * S, L.furnaceZ);
        animGroup.add(dome);
        domeGeo.dispose();

        const stackBandGeo = new THREE.TorusGeometry(0.098 * S, 0.016 * S, 8, 16);
        stackBandGeo.rotateX(Math.PI * 0.5);
        const stackBand = makeMesh('refinery_stack_brass_collar', stackBandGeo, matBrass);
        stackBand.position.set(L.condenserX, L.deckTopY + 1.12 * S, L.furnaceZ);
        animGroup.add(stackBand);
        stackBandGeo.dispose();

        const bridgePipePts = [
            [L.condenserX - 0.06 * S, L.deckTopY + 0.80 * S, L.furnaceZ],
            [L.condenserX * 0.64, L.deckTopY + 0.94 * S, L.furnaceZ],
            [L.rFurnace * 0.86, L.deckTopY + 0.86 * S, L.furnaceZ]
        ];
        const bridgePipeGeo = makeTaperedTube(bridgePipePts, [0.036 * S, 0.034 * S, 0.036 * S], 12, 10);
        animGroup.add(makeMesh('refinery_condenser_return_pipe', bridgePipeGeo, matBrass));
        bridgePipeGeo.dispose();

        condenserTopPos = [L.condenserX, L.deckTopY + 1.40 * S, L.furnaceZ];
    }

    // 8. Hero Asymmetry B: Left-Side (-X) Ore Intake Hopper, Crystal Ore & X-Axis Valve Wheel
    if (L.hasOreHopper) {
        const hopperBinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.36 * S, 0.028 * S, 2, L.smooth, 1.24));
        const hopperBin = markNamedPart(makeMesh('refinery_ore_hopper_bin', hopperBinGeo, matIron));
        hopperBin.position.set(L.hopperX, L.deckTopY + 0.52 * S, L.furnaceZ);
        animGroup.add(hopperBin);
        hopperBinGeo.dispose();

        const hopperRimGeo = makeRoundedBox(0.46 * S, 0.048 * S, 0.46 * S, 0.012 * S, 1, 2.4);
        const hopperRim = makeMesh('refinery_ore_hopper_rim', hopperRimGeo, matBrass);
        hopperRim.position.set(L.hopperX, L.deckTopY + 0.70 * S, L.furnaceZ);
        animGroup.add(hopperRim);
        hopperRimGeo.dispose();

        makeStrutBetween(
            'refinery_hopper_leg_front',
            [L.hopperX - 0.08 * S, L.deckTopY - 0.01 * S, L.furnaceZ + 0.12 * S],
            [L.hopperX - 0.04 * S, L.deckTopY + 0.40 * S, L.furnaceZ + 0.08 * S],
            0.034 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            'refinery_hopper_leg_rear',
            [L.hopperX - 0.08 * S, L.deckTopY - 0.01 * S, L.furnaceZ - 0.12 * S],
            [L.hopperX - 0.04 * S, L.deckTopY + 0.40 * S, L.furnaceZ - 0.08 * S],
            0.034 * S, matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );

        const chutePts = [
            [L.hopperX + 0.08 * S, L.deckTopY + 0.42 * S, L.furnaceZ],
            [L.hopperX * 0.56, L.deckTopY + 0.36 * S, L.furnaceZ],
            [-L.rFurnace * 0.85, L.deckTopY + 0.32 * S, L.furnaceZ]
        ];
        const chuteGeo = makeTaperedTube(chutePts, [0.09 * S, 0.082 * S, 0.085 * S], 10, 8, { profile: 'rect' });
        animGroup.add(makeMesh('refinery_ore_feed_chute', chuteGeo, matCopper));
        chuteGeo.dispose();

        const oreConfigs = [
            { pos: [L.hopperX - 0.06 * S, L.deckTopY + 0.74 * S, L.furnaceZ + 0.04 * S], r: 0.095 * S, rot: [0.2, 0.5, -0.3], seed: 11, glow: false },
            { pos: [L.hopperX + 0.07 * S, L.deckTopY + 0.75 * S, L.furnaceZ - 0.05 * S], r: 0.085 * S, rot: [-0.3, 1.1, 0.2], seed: 23, glow: false },
            { pos: [L.hopperX + 0.01 * S, L.deckTopY + 0.80 * S, L.furnaceZ + 0.01 * S], r: 0.058 * S, rot: [0.4, 0.2, 0.6], seed: 37, glow: true }
        ];
        for (let c = 0; c < oreConfigs.length; c++) {
            const cfg = oreConfigs[c];
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(cfg.r, { wSeg: 7, hSeg: 5, amp: 0.24, freq: 2.2, seed: cfg.seed })));
            const rock = makeMesh(`refinery_raw_ore_${c + 1}`, rockGeo, cfg.glow ? matCoreGlow : matOre, !cfg.glow);
            rock.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
            rock.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
            animGroup.add(rock);
            rockGeo.dispose();
        }

        // X-axis side pressure valve wheel (radial_x AO)
        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [L.hopperX - 0.24 * S, L.deckTopY + 0.52 * S, L.furnaceZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 8, 16);
        vRimGeo.rotateY(Math.PI * 0.5);
        valvePivot.add(makeMesh('refinery_valve_rim', vRimGeo, matValveMetal));
        vRimGeo.dispose();

        const vSpokeGeo = makeRoundedBox(0.022 * S, L.rValve * 1.9, 0.022 * S, 0.005 * S, 1, 2.5);
        const vSp1 = makeMesh('refinery_valve_spoke_1', vSpokeGeo, matIron);
        const vSp2 = makeMesh('refinery_valve_spoke_2', vSpokeGeo, matIron);
        vSp2.rotation.x = Math.PI * 0.5;
        valvePivot.add(vSp1, vSp2);
        vSpokeGeo.dispose();

        const vStemGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.12 * S, 8);
        vStemGeo.rotateZ(Math.PI * 0.5);
        const vStem = makeMesh('refinery_valve_stem', vStemGeo, matIron);
        vStem.position.set(0.05 * S, 0, 0);
        valvePivot.add(vStem);
        vStemGeo.dispose();
    }

    // 9. Sockets & Analytical Physics Colliders
    addSocket('port_a', animGroup, [-L.portX, L.portY, L.furnaceZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.furnaceZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, condenserTopPos, [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([basePlinth, subDeck], { name: 'col_refinery_plinth', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([furnaceMesh, gearbox, rearJacket], { name: 'col_refinery_furnace', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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