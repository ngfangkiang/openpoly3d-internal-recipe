// Asset: rts_ore_smelter | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rts_ore_smelter',
    name: 'RTS Ore Smelter',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'rotary_mechanism', 'equippable_sockets'],
    sceneTags: ['rts', 'smelter', 'refinery', 'furnace', 'industrial', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_forge', options: ['iron_forge', 'cobalt_vanguard', 'amber_syndicate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.6, step: 0.35 },
        smelterTier: { type: 'select', group: 'structure', default: 'mk2_twin_stack', options: ['mk1_basic', 'mk2_twin_stack', 'mk3_overdrive'] },
        hasOreConveyor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mk2 Iron Forge Smelter',
            values: { colorway: 'iron_forge', accentColor: '', footprintWidth: 4.8, smelterTier: 'mk2_twin_stack', hasOreConveyor: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mk1 Compact Smelter',
            values: { colorway: 'iron_forge', accentColor: '', footprintWidth: 4.2, smelterTier: 'mk1_basic', hasOreConveyor: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Mk3 Overdrive Refinery',
            values: { colorway: 'amber_syndicate', accentColor: '', footprintWidth: 5.6, smelterTier: 'mk3_overdrive', hasOreConveyor: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Shift Meltdown',
            values: { colorway: 'cobalt_vanguard', accentColor: '#FF6A1A', footprintWidth: 4.8, smelterTier: 'mk3_overdrive', hasOreConveyor: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cobalt Bunker Foundry',
            values: { colorway: 'cobalt_vanguard', accentColor: '#00E5FF', footprintWidth: 5.15, smelterTier: 'mk2_twin_stack', hasOreConveyor: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_ore_harvester', 'rts_command_center', 'rts_power_generator', 'rts_supply_depot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeCogPoints, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_forge', 'cobalt_vanguard', 'amber_syndicate'], 'iron_forge');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.6, 4.8);
    const smelterTier = pick(options.smelterTier, ['mk1_basic', 'mk2_twin_stack', 'mk3_overdrive'], 'mk2_twin_stack');
    const hasOreConveyor = options.hasOreConveyor !== undefined ? Boolean(options.hasOreConveyor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, smelterTier, hasOreConveyor, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_forge: { armor: '#B85D3B', trim: '#4A525D', concrete: '#777F8A', iron: '#3A414A', brass: '#D4A24C', molten: '#FF6B1A', beacon: '#FF9E2C' },
        cobalt_vanguard: { armor: '#3468B2', trim: '#3D4756', concrete: '#737C88', iron: '#343B44', brass: '#CFA049', molten: '#FF7624', beacon: '#00E5FF' },
        amber_syndicate: { armor: '#C98A2E', trim: '#464C54', concrete: '#7D7B74', iron: '#383C42', brass: '#E2B454', molten: '#FF5E1A', beacon: '#FFBE3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_forge;
    const moltenHex = resolveHex(accentColor, pal.molten);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const plinthW = (footprintWidth + (hasOreConveyor ? 1.55 : 0.95)) * S;
    const plinthH = 0.28 * S;
    const plinthD = 4.6 * S;
    const hallW = footprintWidth * S;
    const hallH = 2.45 * S;
    const hallD = 3.35 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const roofDeckH = 0.22 * S;
    const roofTopY = wallBaseY + hallH + roofDeckH - 0.04 * S;
    const furnaceX = -hallW * 0.23;
    const furnaceZ = -hallD * 0.04;
    const rFurnace = 0.92 * S;
    const furnaceTopY = roofTopY + 1.35 * S;
    const stackH = (smelterTier === 'mk3_overdrive' ? 2.15 : 1.78) * S;
    const stackTopY = furnaceTopY + stackH;
    const gateX = hallW * 0.21;
    const wallTaper = Math.min(0.94, Math.max(0.90, roleProfile.wallTaper || 0.92));

    const L = strictLayout({
        S, plinthW, plinthH, plinthD,
        hallW, hallH, hallD, wallBaseY, roofDeckH, roofTopY, wallTaper,
        furnaceX, furnaceZ, rFurnace, furnaceTopY, stackH, stackTopY,
        gateX, rTurbine: 0.62 * S, rFlywheel: 0.50 * S,
        hasTwinStack: smelterTier !== 'mk1_basic' ? 1 : 0,
        hasOverdrive: smelterTier === 'mk3_overdrive' ? 1 : 0,
        hasConveyor: hasOreConveyor ? 1 : 0
    });

    const matConcrete = makeMat('mat_smelter_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matArmor = makeMat('mat_smelter_armor', 'primary_surface', { color: pal.armor, roughness: 0.44, metalness: 0.18, microKind: 'panel_lines', weathering: 'subtle' });
    const matTrim = makeMat('mat_smelter_trim', 'secondary_trim', { color: pal.trim, roughness: 0.50, metalness: 0.24, microKind: 'panel_lines' });
    const matIron = makeMat('mat_smelter_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_smelter_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matWood = makeMat('mat_smelter_wood', 'wood_natural', { color: '#8C6239', roughness: 0.74, metalness: 0.02 });
    const matOre = makeMat('mat_smelter_ore', 'stone_mineral', { color: '#4A4E59', roughness: 0.84, metalness: 0.12 });
    const matGlass = makeMat('mat_smelter_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.44, depthWrite: false });
    const matMolten = makeMat('mat_smelter_molten', 'emissive_core', {
        color: moltenHex, roughness: 0.14, metalness: 0.06,
        emissive: moltenHex, emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: moltenHex, dayEmissiveIntensity: 0.65, nightEmissive: moltenHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_smelter_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.12, metalness: 0.08,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.28, nightEmissive: beaconHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const plaqueMat = makeCanvasDecal('mat_smelter_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93C';
        const stripeW = w * 0.08;
        for (let i = -2; i < 16; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * stripeW * 2, 0);
            ctx2d.lineTo(i * stripeW * 2 + stripeW, 0);
            ctx2d.lineTo(i * stripeW * 2 + stripeW - h * 0.18, h * 0.18);
            ctx2d.lineTo(i * stripeW * 2 - h * 0.18, h * 0.18);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, h * 0.22, w - 28, h * 0.72);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SMELTER-04', w * 0.5, h * 0.52, w * 0.84);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('ORE REFINERY', w * 0.5, h * 0.78, w * 0.80);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.22 });

    const screenMat = makeCanvasDecal('mat_smelter_console_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111A24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#00E5FF';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FF9E2C';
        const bars = [0.62, 0.84, 0.74, 0.92, 0.68];
        for (let i = 0; i < bars.length; i++) {
            const bh = h * 0.44 * bars[i];
            ctx2d.fillRect(36 + i * 38, h * 0.76 - bh, 24, bh);
        }
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('1480 C', 32, 62, w - 64);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_forge;
        const mHex = rHex(applied.accentColor, p.molten);
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_smelter_armor) matByName.mat_smelter_armor.color.set(p.armor);
        if (matByName.mat_smelter_trim) matByName.mat_smelter_trim.color.set(p.trim);
        if (matByName.mat_smelter_concrete) matByName.mat_smelter_concrete.color.set(p.concrete);
        if (matByName.mat_smelter_iron) matByName.mat_smelter_iron.color.set(p.iron);
        if (matByName.mat_smelter_brass) matByName.mat_smelter_brass.color.set(p.brass);
        if (matByName.mat_smelter_molten) {
            matByName.mat_smelter_molten.color.set(mHex);
            setDayEmissive(matByName.mat_smelter_molten, mHex, 0.65);
            setNightEmissive(matByName.mat_smelter_molten, mHex, 1.65);
        }
        if (matByName.mat_smelter_beacon) {
            matByName.mat_smelter_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_smelter_beacon, bHex, 0.28);
            setNightEmissive(matByName.mat_smelter_beacon, bHex, 1.50);
        }
    });

    const baseGroup = makeGroup('smelter_base_group');
    const furnaceGroup = makeGroup('smelter_furnace_group');
    animGroup.add(baseGroup, furnaceGroup);

    // 1. Stepped Industrial Plinth & Corner Bollards
    const plinth = markNamedPart(makeMesh('smelter_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const innerDeck = makeMesh('smelter_inner_deck', makeRoundedBox(L.plinthW - 0.30 * S, 0.08 * S, L.plinthD - 0.30 * S, 0.03 * S, 2, 2.5), matTrim);
    innerDeck.position.set(0, L.plinthH + 0.02 * S, 0);
    baseGroup.add(innerDeck);

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.12 * S, 0.08 * S], [0.095 * S, 0.12 * S],
        [0.09 * S, 0.42 * S], [0.11 * S, 0.46 * S], [0.08 * S, 0.52 * S], [0, 0.52 * S]
    ], 12);
    const bolX = L.plinthW * 0.5 - 0.26 * S;
    const bolZ = L.plinthD * 0.5 - 0.26 * S;
    for (const [bx, bz, tag] of [[-bolX, bolZ, 'fl'], [bolX, bolZ, 'fr'], [-bolX, -bolZ, 'bl'], [bolX, -bolZ, 'br']]) {
        const bol = makeMesh(`plinth_bollard_${tag}`, bollardGeo, matIron);
        bol.position.set(bx, L.plinthH - 0.02 * S, bz);
        baseGroup.add(bol);
    }
    bollardGeo.dispose();

    // 2. Primary Armored Smelter Hall, Dado & Buttresses
    const hallMesh = markNamedPart(makeMesh('smelter_main_hall', makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.09 * S, 2, 2.4, L.wallTaper), matArmor));
    hallMesh.position.set(0, L.wallBaseY + L.hallH * 0.5, 0);
    baseGroup.add(hallMesh);

    const dadoMesh = makeMesh('smelter_armored_dado', makeRoundedBox(L.hallW + 0.12 * S, 0.58 * S, L.hallD + 0.12 * S, 0.05 * S, 2, 2.45), matIron);
    dadoMesh.position.set(0, L.wallBaseY + 0.29 * S, 0);
    baseGroup.add(dadoMesh);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, L.hallH + 0.06 * S, 0.30 * S, 0.04 * S, 2, 2.5, 0.90));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`hall_buttress_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matTrim);
            rib.position.set(sx * (L.hallW * 0.48), L.wallBaseY + L.hallH * 0.5, sz * (L.hallD * 0.48));
            baseGroup.add(rib);
        }
    }
    buttressGeo.dispose();

    // Roof Deck, Parapet & Clerestory Skylight
    const roofDeck = markNamedPart(makeMesh('smelter_roof_deck', makeRoundedBox(L.hallW * L.wallTaper + 0.22 * S, L.roofDeckH, L.hallD * L.wallTaper + 0.22 * S, 0.05 * S, 2, 2.45), matTrim));
    roofDeck.position.set(0, L.wallBaseY + L.hallH + L.roofDeckH * 0.5 - 0.04 * S, 0);
    baseGroup.add(roofDeck);

    const roofHatch = makeMesh('roof_access_hatch', makeRecessedPanel(0.92 * S, 0.16 * S, 0.86 * S, 0.09 * S, 0.07 * S, 0.02 * S, { upAxis: '+y' }), matIron);
    roofHatch.position.set(L.gateX, L.roofTopY + 0.05 * S, L.hallD * 0.20);
    baseGroup.add(roofHatch);

    // 3. Hero Blast Furnace Vat, Hearth Grate & Molten Slag Basin (Left-Center Asymmetric Mass)
    const furnaceH = (L.furnaceTopY - L.wallBaseY) + 0.04 * S;
    const furnaceVat = markNamedPart(makeMesh('blast_furnace_vat', makeLatheProfile([
        [0, 0], [L.rFurnace * 1.12, 0], [L.rFurnace * 1.08, furnaceH * 0.24],
        [L.rFurnace * 1.02, furnaceH * 0.58], [L.rFurnace * 0.90, furnaceH * 0.86],
        [L.rFurnace * 0.72, furnaceH * 0.96], [L.rFurnace * 0.56, furnaceH], [0, furnaceH]
    ], 22), matIron));
    furnaceVat.position.set(L.furnaceX, L.wallBaseY, L.furnaceZ);
    furnaceGroup.add(furnaceVat);

    const bandGeo = makeLatheProfile([
        [0, -0.07 * S], [L.rFurnace * 1.04, -0.07 * S], [L.rFurnace * 1.08, -0.04 * S],
        [L.rFurnace * 1.08, 0.04 * S], [L.rFurnace * 1.04, 0.07 * S], [0, 0.07 * S]
    ], 20);
    for (const [bi, frac, sc] of [[1, 0.34, 1.02], [2, 0.62, 0.96], [3, 0.84, 0.88]]) {
        const band = makeMesh(`furnace_band_${bi}`, bandGeo, matBrass);
        band.position.set(L.furnaceX, L.wallBaseY + furnaceH * frac, L.furnaceZ);
        band.scale.set(sc, 1, sc);
        furnaceGroup.add(band);
    }
    bandGeo.dispose();

    // Primary Chimney Stack
    const rStackBot = 0.50 * S;
    const rStackTop = 0.36 * S;
    const primaryStack = markNamedPart(makeMesh('smelter_chimney_primary', makeLatheProfile([
        [0, 0], [rStackBot * 1.15, 0], [rStackBot, 0.14 * S], [rStackTop * 1.08, L.stackH * 0.78],
        [rStackTop * 1.26, L.stackH * 0.86], [rStackTop * 1.24, L.stackH * 0.96],
        [rStackTop * 0.96, L.stackH], [rStackTop * 0.68, L.stackH], [rStackTop * 0.62, L.stackH * 0.86], [0, L.stackH * 0.86]
    ], 18), matTrim));
    primaryStack.position.set(L.furnaceX, L.furnaceTopY - 0.08 * S, L.furnaceZ);
    furnaceGroup.add(primaryStack);

    const stackEmber = makeMesh('chimney_ember_throat', makeLatheProfile([
        [0, 0], [rStackTop * 0.62, 0], [rStackTop * 0.56, 0.08 * S], [0, 0.10 * S]
    ], 14), matMolten, false);
    stackEmber.position.set(L.furnaceX, L.stackTopY - 0.24 * S, L.furnaceZ);
    furnaceGroup.add(stackEmber);

    // Front-Left Furnace Hearth Window (Proud of tapered wall) + Bridged Grate Bars
    const hearthY = L.wallBaseY + 1.18 * S;
    const zFrontAtHearth = L.hallD * 0.5 * (1 - (1 - L.wallTaper) * ((hearthY - L.wallBaseY) / L.hallH));
    const hearthFrame = markNamedPart(makeMesh('furnace_hearth_frame', makeRecessedPanel(1.08 * S, 1.04 * S, 0.26 * S, 0.11 * S, 0.14 * S, 0.024 * S), matIron));
    hearthFrame.position.set(L.furnaceX, hearthY, zFrontAtHearth + 0.10 * S);
    furnaceGroup.add(hearthFrame);

    const hearthCore = makeMesh('furnace_molten_core', makeRoundedBox(0.80 * S, 0.76 * S, 0.08 * S, 0.02 * S, 1, 2.5), matMolten, false);
    hearthCore.position.set(L.furnaceX, hearthY, zFrontAtHearth + 0.11 * S);
    furnaceGroup.add(hearthCore);

    for (const dx of [-0.22 * S, 0, 0.22 * S]) {
        makeStrutBetween(`hearth_grate_bar_${dx === 0 ? 'c' : dx > 0 ? 'r' : 'l'}`,
            [L.furnaceX + dx, hearthY - 0.42 * S, zFrontAtHearth + 0.20 * S],
            [L.furnaceX + dx, hearthY + 0.42 * S, zFrontAtHearth + 0.20 * S],
            0.028 * S, matIron, { parent: furnaceGroup, embed: 0.02 * S });
    }

    // Molten Pour Spout & Crucible Basin (Clamped inside Plinth)
    const basinZ = Math.min(L.plinthD * 0.5 - 0.46 * S, L.hallD * 0.5 + 0.36 * S);
    const basinFrame = markNamedPart(makeMesh('molten_slag_basin', makeRecessedPanel(0.96 * S, 0.42 * S, 0.72 * S, 0.11 * S, 0.22 * S, 0.025 * S, { upAxis: '+y' }), matConcrete));
    basinFrame.position.set(L.furnaceX, L.plinthH + 0.19 * S, basinZ);
    baseGroup.add(basinFrame);

    const basinLava = makeMesh('molten_slag_pool', makeRoundedBox(0.70 * S, 0.08 * S, 0.46 * S, 0.02 * S, 1, 2.5), matMolten, false);
    basinLava.position.set(L.furnaceX, L.plinthH + 0.26 * S, basinZ);
    baseGroup.add(basinLava);

    const pourSpout = makeMesh('molten_pour_spout', makeRoundedBox(0.32 * S, 0.12 * S, 0.56 * S, 0.02 * S, 2, 2.4), matIron);
    pourSpout.position.set(L.furnaceX, L.wallBaseY + 0.64 * S, zFrontAtHearth + 0.22 * S);
    pourSpout.rotation.x = 0.34;
    furnaceGroup.add(pourSpout);

    const lavaStream = makeMesh('molten_pour_stream', makeTaperedTube([
        [L.furnaceX, L.wallBaseY + 0.68 * S, zFrontAtHearth + 0.14 * S],
        [L.furnaceX, L.wallBaseY + 0.54 * S, basinZ - 0.04 * S],
        [L.furnaceX, L.plinthH + 0.24 * S, basinZ]
    ], [0.055 * S, 0.048 * S, 0.065 * S], 10, 8), matMolten, false);
    furnaceGroup.add(lavaStream);

    // 4. Front-Right Armored Loading Bay, Awning, Plaque & Operator Console
    const gateY = L.wallBaseY + 0.92 * S;
    const zFrontAtGate = L.hallD * 0.5 * (1 - (1 - L.wallTaper) * ((gateY - L.wallBaseY) / L.hallH));
    const gateBay = markNamedPart(makeMesh('smelter_loading_gate', makeRecessedPanel(1.36 * S, 1.72 * S, 0.30 * S, 0.12 * S, 0.20 * S, 0.025 * S), matTrim));
    gateBay.position.set(L.gateX, gateY, zFrontAtGate + 0.11 * S);
    baseGroup.add(gateBay);

    const gateShutter = makeMesh('loading_gate_shutter', makeRoundedBox(1.06 * S, 1.44 * S, 0.08 * S, 0.02 * S, 1, 2.5), matIron);
    gateShutter.position.set(L.gateX, gateY, zFrontAtGate + 0.09 * S);
    baseGroup.add(gateShutter);

    const awning = makeMesh('loading_bay_awning', makeRoundedBox(1.70 * S, 0.14 * S, 0.68 * S, 0.03 * S, 2, 2.45), matArmor);
    awning.position.set(L.gateX, L.wallBaseY + 1.94 * S, zFrontAtGate + 0.34 * S);
    awning.rotation.x = 0.20;
    baseGroup.add(awning);
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`awning_brace_${sgn > 0 ? 'r' : 'l'}`,
            [L.gateX + sgn * 0.68 * S, L.wallBaseY + 1.54 * S, zFrontAtGate + 0.04 * S],
            [L.gateX + sgn * 0.68 * S, L.wallBaseY + 1.88 * S, zFrontAtGate + 0.56 * S],
            0.036 * S, matIron, { parent: baseGroup, embed: 0.03 * S });
    }

    const plaquePlate = makeMesh('smelter_sign_plate', makeRoundedBox(1.22 * S, 0.44 * S, 0.08 * S, 0.02 * S, 1, 2.5), matIron);
    plaquePlate.position.set(L.gateX, L.wallBaseY + 2.18 * S, zFrontAtGate + 0.10 * S);
    baseGroup.add(plaquePlate);
    mountSurfaceDecal('smelter_id_plaque', plaquePlate, plaqueMat, [1.14 * S, 0.38 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: baseGroup });

    // Operator Telemetry Console beside Loading Bay
    const consoleX = L.gateX + 0.92 * S;
    const consoleZ = Math.min(L.plinthD * 0.5 - 0.36 * S, L.hallD * 0.5 + 0.26 * S);
    const consoleBody = markNamedPart(makeMesh('operator_console', makeRoundedBox(0.46 * S, 0.92 * S, 0.40 * S, 0.04 * S, 2, 2.5, 0.90), matTrim));
    consoleBody.position.set(consoleX, L.plinthH + 0.44 * S, consoleZ);
    baseGroup.add(consoleBody);
    const consoleHood = makeMesh('operator_console_hood', makeRecessedPanel(0.40 * S, 0.34 * S, 0.14 * S, 0.04 * S, 0.06 * S, 0.015 * S), matIron);
    consoleHood.position.set(consoleX, L.plinthH + 0.72 * S, consoleZ + 0.18 * S);
    baseGroup.add(consoleHood);
    mountSurfaceDecal('operator_console_display', consoleHood, screenMat, [0.30 * S, 0.24 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: baseGroup });

    // 5. Rotary Mechanism #1: Roof Exhaust Cooling Turbine (rotor_pivot)
    const turbX = L.hallW * 0.23;
    const turbZ = -L.hallD * 0.16;
    const turbShroud = markNamedPart(makeMesh('exhaust_turbine_shroud', makeLatheProfile([
        [0, 0], [L.rTurbine * 1.18, 0], [L.rTurbine * 1.14, 0.34 * S],
        [L.rTurbine * 1.04, 0.40 * S], [L.rTurbine * 0.92, 0.40 * S],
        [L.rTurbine * 0.92, 0.10 * S], [0, 0.10 * S]
    ], 22), matTrim));
    turbShroud.position.set(turbX, L.roofTopY - 0.02 * S, turbZ);
    baseGroup.add(turbShroud);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [turbX, L.roofTopY + 0.20 * S, turbZ], {
        role: 'exhaust_turbine', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 52, spinAxis: 'y' }
    }));
    const turbHub = makeMesh('turbine_hub_cone', makeLatheProfile([
        [0, -0.06 * S], [0.16 * S, -0.06 * S], [0.15 * S, 0.08 * S], [0.09 * S, 0.18 * S], [0, 0.20 * S]
    ], 14), matBrass);
    rotorPivot.add(turbHub);
    const bladeGeo = makeRoundedBox(0.16 * S, 0.04 * S, L.rTurbine * 0.78, 0.01 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`turbine_blade_${b + 1}`, bladeGeo, matIron);
        blade.position.set(Math.sin(ang) * L.rTurbine * 0.46, 0.02 * S, Math.cos(ang) * L.rTurbine * 0.46);
        blade.rotation.set(0, ang, 0);
        blade.rotateZ(0.42);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 6. Rotary Mechanism #2: Left-Flank Drive Flywheel Cog (gear_pivot)
    const wheelY = L.wallBaseY + 1.16 * S;
    const xLeftAtWheel = L.hallW * 0.5 * (1 - (1 - L.wallTaper) * ((wheelY - L.wallBaseY) / L.hallH));
    const wheelX = -(xLeftAtWheel + 0.16 * S);
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [wheelX, wheelY, 0.12 * S], {
        role: 'drive_flywheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'x' }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rFlywheel, L.rFlywheel * 0.76, 0.46), 0.12 * S, 0.018 * S, { axis: 'x' }));
    const cogMesh = makeMesh('drive_flywheel_cog', cogGeo, matIron);
    gearPivot.add(cogMesh);
    const cogCap = makeMesh('drive_flywheel_cap', makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.10 * S], [0.11 * S, 0.15 * S], [0, 0.15 * S]
    ], 14), matBrass);
    cogCap.rotation.z = Math.PI * 0.5;
    cogCap.position.set(-0.04 * S, 0, 0);
    gearPivot.add(cogCap);
    makeStrutBetween('flywheel_axle_shaft', [wheelX + 0.02 * S, wheelY, 0.12 * S], [-(xLeftAtWheel - 0.14 * S), wheelY, 0.12 * S], 0.08 * S, matIron, { parent: baseGroup, embed: 0.03 * S });

    // 7. Back-3/4 Polish: Rear Radiator Bank, Coolant Tank & Overhead Pressure Pipes
    const rearY = L.wallBaseY + 1.24 * S;
    const zRearAtRad = L.hallD * 0.5 * (1 - (1 - L.wallTaper) * ((rearY - L.wallBaseY) / L.hallH));
    const radiator = markNamedPart(makeMesh('rear_radiator_bay', makeRecessedPanel(1.52 * S, 1.06 * S, 0.22 * S, 0.10 * S, 0.11 * S, 0.02 * S, { face: '-z' }), matTrim));
    radiator.position.set(L.hallW * 0.18, rearY, -(zRearAtRad + 0.09 * S));
    baseGroup.add(radiator);
    const finGeo = makeRoundedBox(1.24 * S, 0.06 * S, 0.14 * S, 0.012 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`rear_radiator_fin_${f + 1}`, finGeo, matIron);
        fin.position.set(L.hallW * 0.18, rearY - 0.30 * S + f * 0.20 * S, -(zRearAtRad + 0.11 * S));
        baseGroup.add(fin);
    }
    finGeo.dispose();

    const tankZ = -(L.hallD * 0.5 + 0.34 * S);
    const coolantTank = markNamedPart(makeMesh('rear_coolant_tank', makeLatheProfile([
        [0, -0.68 * S], [0.24 * S, -0.64 * S], [0.32 * S, -0.52 * S],
        [0.32 * S, 0.52 * S], [0.24 * S, 0.64 * S], [0, 0.68 * S]
    ], 16), matArmor));
    coolantTank.rotation.z = Math.PI * 0.5;
    coolantTank.position.set(-L.hallW * 0.16, L.plinthH + 0.44 * S, tankZ);
    baseGroup.add(coolantTank);
    for (const dx of [-0.36 * S, 0.36 * S]) {
        makeStrutBetween(`coolant_cradle_${dx > 0 ? 'r' : 'l'}`,
            [-L.hallW * 0.16 + dx, L.plinthH - 0.02 * S, tankZ],
            [-L.hallW * 0.16 + dx, L.plinthH + 0.28 * S, tankZ],
            0.06 * S, matIron, { parent: baseGroup, embed: 0.03 * S });
    }
    const rearPipe = makeMesh('rear_coolant_pipe', makeTaperedTube([
        [-L.hallW * 0.16, L.plinthH + 0.72 * S, tankZ],
        [-L.hallW * 0.16, L.wallBaseY + 1.85 * S, tankZ],
        [L.furnaceX, L.roofTopY + 0.42 * S, L.furnaceZ - L.rFurnace * 0.65]
    ], 0.075 * S, 14, 10), matBrass);
    furnaceGroup.add(rearPipe);

    // 8. Structure Tier Upgrades (mk2_twin_stack & mk3_overdrive)
    if (smelterTier !== 'mk1_basic') {
        const auxX = L.furnaceX + 1.05 * S;
        const auxZ = -L.hallD * 0.24;
        const auxStackH = L.stackH * 0.82;
        const auxStack = markNamedPart(makeMesh('smelter_chimney_secondary', makeLatheProfile([
            [0, 0], [0.38 * S, 0], [0.34 * S, 0.14 * S], [0.26 * S, auxStackH * 0.82],
            [0.32 * S, auxStackH * 0.90], [0.24 * S, auxStackH], [0, auxStackH]
        ], 16), matTrim));
        auxStack.position.set(auxX, L.roofTopY - 0.04 * S, auxZ);
        furnaceGroup.add(auxStack);

        makeStrutBetween('chimney_cross_duct',
            [L.furnaceX, L.furnaceTopY + 0.56 * S, L.furnaceZ],
            [auxX, L.roofTopY + auxStackH * 0.68, auxZ],
            0.12 * S, matIron, { parent: furnaceGroup, embed: 0.14 * S });

        // Stacked Refined Ingot Pallet (Clamped inside Plinth)
        const palX = -L.hallW * 0.44;
        const palZ = Math.min(L.plinthD * 0.5 - 0.48 * S, L.hallD * 0.5 + 0.34 * S);
        const pallet = makeMesh('ingot_pallet_skid', makeRoundedBox(0.84 * S, 0.10 * S, 0.64 * S, 0.02 * S, 1, 2.5), matWood);
        pallet.position.set(palX, L.plinthH + 0.07 * S, palZ);
        baseGroup.add(pallet);
        const ingotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.48 * S, 0.02 * S, 1, 2.5, 0.76));
        for (const [ii, ix, iy] of [[1, -0.22 * S, 0], [2, 0, 0], [3, 0.22 * S, 0], [4, -0.11 * S, 0.11 * S], [5, 0.11 * S, 0.11 * S]]) {
            const ing = makeMesh(`refined_ingot_${ii}`, ingotGeo, matBrass);
            ing.position.set(palX + ix, L.plinthH + 0.17 * S + iy, palZ);
            ing.rotation.y = (rand() - 0.5) * 0.08;
            baseGroup.add(ing);
        }
        ingotGeo.dispose();
    }

    if (smelterTier === 'mk3_overdrive') {
        const coilGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.22 * S, 0.18 * S], [0.26 * S, 0.26 * S],
            [0.20 * S, 0.42 * S], [0.26 * S, 0.56 * S], [0.20 * S, 0.72 * S],
            [0.24 * S, 0.86 * S], [0.16 * S, 0.96 * S], [0, 0.96 * S]
        ], 14);
        const ringGeo = makeLatheProfile([
            [0, -0.04 * S], [0.27 * S, -0.04 * S], [0.28 * S, 0.04 * S], [0, 0.04 * S]
        ], 14);
        for (const [ci, cx, cz] of [[1, L.furnaceX - L.rFurnace * 0.94, L.furnaceZ + 0.36 * S], [2, L.furnaceX + L.rFurnace * 0.94, L.furnaceZ + 0.36 * S]]) {
            const coil = markNamedPart(makeMesh(`overdrive_coil_${ci}`, coilGeo, matIron));
            coil.position.set(cx, L.roofTopY - 0.04 * S, cz);
            const ring = makeMesh(`overdrive_coil_glow_${ci}`, ringGeo, matBeacon, false);
            ring.position.set(cx, L.roofTopY + 0.46 * S, cz);
            furnaceGroup.add(coil, ring);
            makeStrutBetween(`overdrive_busbar_${ci}`, [cx, L.roofTopY + 0.72 * S, cz], [L.furnaceX, L.roofTopY + 0.78 * S, L.furnaceZ], 0.045 * S, matBrass, { parent: furnaceGroup, embed: 0.06 * S });
        }
        coilGeo.dispose();
        ringGeo.dispose();

        // Warning Beacon Mast on Rear-Right Roof Corner
        const bcnX = L.hallW * 0.38;
        const bcnZ = -L.hallD * 0.34;
        const bcnMast = makeMesh('overdrive_beacon_mast', makeLatheProfile([
            [0, 0], [0.18 * S, 0], [0.12 * S, 0.16 * S], [0.06 * S, 0.68 * S], [0.13 * S, 0.76 * S], [0, 0.76 * S]
        ], 12), matIron);
        bcnMast.position.set(bcnX, L.roofTopY - 0.02 * S, bcnZ);
        const bcnCore = makeMesh('overdrive_beacon_core', makeSmoothBlob(0.09 * S, { wSeg: 10, hSeg: 8, amp: 0.0 }), matBeacon, false);
        bcnCore.position.set(bcnX, L.roofTopY + 0.86 * S, bcnZ);
        const bcnDome = makeMesh('overdrive_beacon_glass', makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.13 * S, 0.16 * S], [0.09 * S, 0.24 * S], [0, 0.26 * S]
        ], 14), matGlass, false);
        bcnDome.position.set(bcnX, L.roofTopY + 0.74 * S, bcnZ);
        baseGroup.add(bcnMast, bcnCore, bcnDome);
    }

    // 9. Optional Right-Side Ore Intake Conveyor, Hopper & Raw Ore Chunks
    const conveyorGroup = makeGroup('ore_conveyor_group');
    animGroup.add(conveyorGroup);
    if (hasOreConveyor) {
        const hopX = Math.min(L.plinthW * 0.5 - 0.56 * S, L.hallW * 0.5 + 0.92 * S);
        const hopZ = 0.08 * S;
        const hopper = markNamedPart(makeMesh('ore_intake_hopper', makeRoundedBox(0.92 * S, 0.74 * S, 1.06 * S, 0.05 * S, 2, 2.45, 1.24), matTrim));
        hopper.position.set(hopX, L.plinthH + 0.38 * S, hopZ);
        conveyorGroup.add(hopper);

        const wallInX = L.hallW * 0.5 * L.wallTaper;
        const chuteFrame = makeMesh('ore_wall_chute', makeRecessedPanel(0.24 * S, 0.82 * S, 0.88 * S, 0.08 * S, 0.12 * S, 0.02 * S, { upAxis: '+x' }), matIron);
        chuteFrame.position.set(wallInX + 0.06 * S, L.wallBaseY + 1.56 * S, hopZ);
        conveyorGroup.add(chuteFrame);

        const convMidX = (hopX + wallInX) * 0.5;
        const convMidY = L.plinthH + 1.02 * S;
        const convLen = Math.hypot(hopX - wallInX, 0.92 * S) + 0.18 * S;
        const convTilt = Math.atan2(0.92 * S, hopX - wallInX);
        const beltBed = markNamedPart(makeMesh('ore_conveyor_bed', makeRoundedBox(convLen, 0.16 * S, 0.68 * S, 0.03 * S, 2, 2.5), matIron));
        beltBed.position.set(convMidX, convMidY, hopZ);
        beltBed.rotation.z = -convTilt;
        conveyorGroup.add(beltBed);

        for (const sz of [-0.30 * S, 0.30 * S]) {
            makeStrutBetween(`conveyor_trestle_${sz > 0 ? 'f' : 'b'}`,
                [convMidX + 0.10 * S, L.plinthH - 0.02 * S, hopZ + sz],
                [convMidX + 0.10 * S, convMidY - 0.06 * S, hopZ + sz],
                0.045 * S, matIron, { parent: conveyorGroup, embed: 0.03 * S });
        }

        const oreGeo = makeFaceted(makeSmoothBlob(0.16 * S, { wSeg: 7, hSeg: 6, amp: 0.24, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05 }));
        for (let oi = 0; oi < 4; oi++) {
            const t = oi / 3;
            const ox = hopX - 0.08 * S - t * (hopX - wallInX - 0.18 * S);
            const oy = L.plinthH + 0.74 * S + t * 0.72 * S;
            const chunk = makeMesh(`raw_ore_chunk_${oi + 1}`, oreGeo, oi % 2 === 0 ? matOre : matBrass);
            chunk.position.set(ox, oy, hopZ + (oi % 2 === 0 ? -0.10 : 0.10) * S);
            chunk.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.2);
            conveyorGroup.add(chunk);
        }
        oreGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.gateX, L.plinthH, L.hallD * 0.5 + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [turbX, L.roofTopY + 0.42 * S, turbZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', animGroup, [L.furnaceX, L.stackTopY, L.furnaceZ], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });
    addSocket('port_a', animGroup, [L.hallW * 0.5 + 0.08 * S, L.wallBaseY + 0.96 * S, 0.08 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_smelter_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(furnaceGroup, { name: 'col_smelter_furnace', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (hasOreConveyor) {
        addAutoCollider(conveyorGroup, { name: 'col_smelter_conveyor', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}