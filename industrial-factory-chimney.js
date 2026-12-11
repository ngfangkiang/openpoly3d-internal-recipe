// Asset: industrial_factory_chimney | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | 25.5m Tapered Industrial Smokestack
export const meta = {
    id: 'industrial_factory_chimney',
    name: 'Industrial Factory Chimney',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'industrial_exhaust', 'night_beacon'],
    sceneTags: ['factory', 'chimney', 'smokestack', 'industrial', 'landmark', 'foundry', 'tower'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brick_soot', options: ['brick_soot', 'concrete_hazard', 'iron_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasCatwalkAndLadder: { type: 'boolean', group: 'structure', default: true },
        hasSideFlueManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Brick Smokestack',
            values: { colorway: 'brick_soot', accentColor: '', stackHeightRatio: 1.0, hasCatwalkAndLadder: true, hasSideFlueManifold: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Boiler Stack',
            values: { colorway: 'brick_soot', accentColor: '', stackHeightRatio: 0.85, hasCatwalkAndLadder: false, hasSideFlueManifold: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Hazard Cooling Stack',
            values: { colorway: 'concrete_hazard', accentColor: '', stackHeightRatio: 1.15, hasCatwalkAndLadder: true, hasSideFlueManifold: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Foundry Shift',
            values: { colorway: 'iron_foundry', accentColor: '#FF5A2C', stackHeightRatio: 1.05, hasCatwalkAndLadder: true, hasSideFlueManifold: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Standalone Concrete Tower',
            values: { colorway: 'concrete_hazard', accentColor: '#FF9E2C', stackHeightRatio: 0.95, hasCatwalkAndLadder: true, hasSideFlueManifold: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['heavy_factory_boiler', 'industrial_gantry_crane', 'pressurized_steam_manifold', 'factory_warehouse_bay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        placeOnPlinth, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brick_soot', 'concrete_hazard', 'iron_foundry'], 'brick_soot');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackHeightRatio = clamp(options.stackHeightRatio, 0.85, 1.15, 1.0);
    const hasCatwalkAndLadder = options.hasCatwalkAndLadder !== undefined ? Boolean(options.hasCatwalkAndLadder) : true;
    const hasSideFlueManifold = options.hasSideFlueManifold !== undefined ? Boolean(options.hasSideFlueManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, stackHeightRatio, hasCatwalkAndLadder, hasSideFlueManifold, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        brick_soot: {
            masonry: '#A84A38', concrete: '#6F757D', iron: '#383F48',
            steel: '#B4C0CC', warning: '#E8A328', soot: '#252930', glow: '#FF5E2B'
        },
        concrete_hazard: {
            masonry: '#8B929B', concrete: '#656C75', iron: '#343B44',
            steel: '#BCC8D4', warning: '#C93B4B', soot: '#23272E', glow: '#FF9E2C'
        },
        iron_foundry: {
            masonry: '#48505B', concrete: '#555C66', iron: '#2C323B',
            steel: '#C4924A', warning: '#D4A24C', soot: '#1E2228', glow: '#FF5A2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brick_soot;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        slabW: 9.2 * S,
        slabH: 0.64 * S,
        plinthW: 7.6 * S,
        plinthH: 1.80 * S,
        pedW: 5.9 * S,
        pedH: 3.80 * S,
        pedTaper: 0.90,
        shaftBotY: 6.18 * S,
        shaftH: 18.2 * S * stackHeightRatio,
        rShaftBot: 2.22 * S,
        rShaftTop: 1.28 * S,
        rCrown: 1.56 * S,
        rBore: 0.96 * S,
        rFlue: 0.92 * S,
        flueY: 4.15 * S,
        flueEndX: 5.15 * S,
        catwalkT: 0.74,
        rGauge: 0.30 * S
    });

    const evalShaftRadius = (t) => {
        const u = Math.max(0, Math.min(1, t));
        return L.rShaftBot * (1 - u) + L.rShaftTop * u + Math.sin(u * Math.PI) * 0.06 * S;
    };

    const matConcrete = makeMat('mat_ch_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matMasonry = makeMat('mat_ch_masonry', 'primary_surface', {
        color: pal.masonry, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
    });
    const matIron = makeMat('mat_ch_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microTexture: true, microKind: 'metal'
    });
    const matSteel = makeMat('mat_ch_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
    });
    const matWarning = makeMat('mat_ch_warning', 'secondary_trim', {
        color: pal.warning, roughness: 0.46, metalness: 0.06
    });
    const matSoot = makeMat('mat_ch_soot', 'stone_mineral', {
        color: pal.soot, roughness: 0.92, metalness: 0.02
    });
    const matGlow = makeMat('mat_ch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brick_soot;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ch_masonry) matByName.mat_ch_masonry.color.set(p.masonry);
        if (matByName.mat_ch_concrete) matByName.mat_ch_concrete.color.set(p.concrete);
        if (matByName.mat_ch_iron) matByName.mat_ch_iron.color.set(p.iron);
        if (matByName.mat_ch_steel) matByName.mat_ch_steel.color.set(p.steel);
        if (matByName.mat_ch_warning) matByName.mat_ch_warning.color.set(p.warning);
        if (matByName.mat_ch_soot) matByName.mat_ch_soot.color.set(p.soot);
        if (matByName.mat_ch_glow) {
            matByName.mat_ch_glow.color.set(g);
            setDayEmissive(matByName.mat_ch_glow, g, 0.28);
            setNightEmissive(matByName.mat_ch_glow, g, 1.75);
        }
    });

    // 1. Foundation Slab, Stepped Concrete Plinth & Furnace Chamber Pedestal
    const slab = markNamedPart(makeMesh('chimney_foundation_slab', makeRoundedBox(L.slabW, L.slabH, L.slabW, 0.12 * S, 2, 2.45), matConcrete));
    slab.position.set(0, L.slabH * 0.5, 0);
    animGroup.add(slab);

    const plinth = markNamedPart(makeMesh('chimney_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.14 * S, 2, 2.45, 0.94), matConcrete));
    plinth.position.set(0, L.slabH + L.plinthH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinth);

    const pedBaseY = L.slabH + L.plinthH - 0.04 * S;
    const pedestal = markNamedPart(makeMesh('chimney_furnace_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedW, 0.14 * S, 2, 2.5, L.pedTaper)), matMasonry));
    pedestal.position.set(0, pedBaseY + L.pedH * 0.5, 0);
    animGroup.add(pedestal);

    const pedTopY = pedBaseY + L.pedH;
    const corniceLower = markNamedPart(makeMesh('chimney_pedestal_cornice', makeRoundedBox(L.pedW * L.pedTaper + 0.62 * S, 0.36 * S, L.pedW * L.pedTaper + 0.62 * S, 0.08 * S, 2, 2.45), matConcrete));
    corniceLower.position.set(0, pedTopY - 0.06 * S, 0);
    const corniceCap = makeMesh('chimney_pedestal_iron_cap', makeRoundedBox(L.pedW * L.pedTaper + 0.34 * S, 0.22 * S, L.pedW * L.pedTaper + 0.34 * S, 0.06 * S, 1, 2.45), matIron);
    corniceCap.position.set(0, pedTopY + 0.20 * S, 0);
    animGroup.add(corniceLower, corniceCap);

    // Corner buttress pilasters + plinth safety bollards
    const pilGeo = makeRoundedBox(0.68 * S, L.pedH - 0.26 * S, 0.68 * S, 0.08 * S, 1, 2.45, 0.88);
    const bolGeo = makeRoundedBox(0.36 * S, 0.82 * S, 0.36 * S, 0.06 * S, 1, 2.45);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`chimney_corner_pilaster_${tag}`, pilGeo, matConcrete);
            pil.position.set(sx * (L.pedW * 0.45), pedBaseY + (L.pedH - 0.26 * S) * 0.5, sz * (L.pedW * 0.45));
            animGroup.add(pil);

            const bol = makeMesh(`chimney_plinth_bollard_${tag}`, bolGeo, matWarning);
            bol.position.set(sx * (L.plinthW * 0.44), L.slabH + L.plinthH + 0.36 * S, sz * (L.plinthW * 0.44));
            animGroup.add(bol);
        }
    }
    pilGeo.dispose();
    bolGeo.dispose();

    // Front (+Z) Recessed Furnace Inspection Vestibule & Glowing Ember Grate
    const hatchH = 2.15 * S;
    const hatchD = 0.56 * S;
    const hatchRecess = 0.34 * S;
    const hatchBotY = pedBaseY + 0.24 * S;
    const zWallFront = L.pedW * 0.5 * (1 - (1 - L.pedTaper) * ((hatchBotY - pedBaseY) / L.pedH));
    const hatchCenterZ = zWallFront + hatchD * 0.5 - (hatchD - hatchRecess) + 0.08 * S;

    const furnaceDoor = markNamedPart(makeMesh('chimney_furnace_alcove', makeRecessedPanel(1.96 * S, hatchH, hatchD, 0.22 * S, hatchRecess, 0.05 * S), matIron));
    furnaceDoor.position.set(0, hatchBotY + hatchH * 0.5, hatchCenterZ);
    animGroup.add(furnaceDoor);

    const emberBack = makeMesh('chimney_furnace_ember_core', makeRoundedBox(1.40 * S, 1.58 * S, 0.08 * S, 0.02 * S, 1, 2.4), matGlow, false);
    emberBack.position.set(0, hatchBotY + hatchH * 0.5, hatchCenterZ + hatchD * 0.5 - hatchRecess + 0.06 * S);
    animGroup.add(emberBack);

    const grateZ = hatchCenterZ + hatchD * 0.5 - 0.10 * S;
    for (let gi = -2; gi <= 2; gi++) {
        const barX = gi * 0.26 * S;
        animGroup.add(makeStrutBetween(
            `chimney_furnace_grate_bar_${gi + 3}`,
            [barX, hatchBotY + 0.16 * S, grateZ],
            [barX, hatchBotY + hatchH - 0.16 * S, grateZ],
            0.045 * S, matIron, { embed: 0.04 * S, radialSeg: 6 }
        ));
    }

    // 512px Industrial Hazard & Stack Identification Plaque (+Z upper pedestal)
    const matPlaque = makeCanvasDecal('mat_ch_hazard_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A328';
        ctx2d.fillRect(0, 0, w, 28);
        ctx2d.fillRect(0, h - 28, w, 28);
        ctx2d.fillStyle = '#232830';
        for (let sx = -40; sx < w + 40; sx += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 22, 0);
            ctx2d.lineTo(sx + 6, 28);
            ctx2d.lineTo(sx - 16, 28);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 28);
            ctx2d.lineTo(sx + 22, h - 28);
            ctx2d.lineTo(sx + 6, h);
            ctx2d.lineTo(sx - 16, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STACK-04', w * 0.5, h * 0.43, w - 48);
        ctx2d.fillStyle = '#E8A328';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('HIGH TEMP EXHAUST', w * 0.5, h * 0.72, w - 48);
    }, {
        width: 512, height: 192,
        dayEmissive: '#E8A328', dayEmissiveIntensity: 0.08,
        nightEmissive: '#E8A328', nightEmissiveIntensity: 0.55
    });
    mountSurfaceDecal('chimney_hazard_plaque', pedestal, matPlaque, [2.35 * S, 0.82 * S], {
        face: '+z', offsetUV: [0, 1.18 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // Back (-Z) Ash Cleanout Hatch & Twin Steam Relief Pipes (back_34 detail)
    const backHatch = markNamedPart(makeMesh('chimney_ash_cleanout_hatch', makeRecessedPanel(1.55 * S, 1.45 * S, 0.44 * S, 0.18 * S, 0.24 * S, 0.04 * S, { upAxis: '-z' }), matIron));
    backHatch.position.set(0, pedBaseY + 1.15 * S, -(zWallFront + 0.12 * S));
    animGroup.add(backHatch);

    for (const sx of [-1, 1]) {
        const pipeX = sx * 1.45 * S;
        const pipeZ = -(L.pedW * 0.5 + 0.22 * S);
        animGroup.add(makeStrutBetween(`chimney_relief_pipe_${sx > 0 ? 'l' : 'r'}`, [pipeX, L.slabH + 0.10 * S, pipeZ], [pipeX, pedTopY - 0.12 * S, pipeZ], 0.14 * S, matSteel, { embed: 0.05 * S, radialSeg: 10 }));
        animGroup.add(makeStrutBetween(`chimney_relief_brace_${sx > 0 ? 'l' : 'r'}`, [pipeX, pedBaseY + 1.8 * S, pipeZ], [pipeX, pedBaseY + 1.8 * S, -(L.pedW * 0.42)], 0.07 * S, matIron, { embed: 0.04 * S, radialSeg: 6 }));
    }

    // Left (-X) Electrical Control Cabinet & Vertical Conduit
    const boxW = 0.62 * S;
    const ctrlBox = markNamedPart(makeMesh('chimney_control_cabinet', makeRoundedBox(boxW, 1.38 * S, 1.24 * S, 0.07 * S, 2, 2.45), matSteel));
    ctrlBox.position.set(-(L.pedW * 0.5 + boxW * 0.36), pedBaseY + 1.35 * S, 0.35 * S);
    animGroup.add(ctrlBox);

    const ctrlInd = makeMesh('chimney_control_status_light', new THREE.SphereGeometry(0.11 * S, 8, 6), matGlow, false);
    ctrlInd.position.set(-(L.pedW * 0.5 + boxW * 0.86), pedBaseY + 1.78 * S, 0.35 * S);
    animGroup.add(ctrlInd);

    animGroup.add(makeStrutBetween('chimney_conduit_pipe_a', [-(L.pedW * 0.5 + 0.24 * S), pedBaseY + 2.0 * S, 0.12 * S], [-(L.pedW * 0.5 + 0.24 * S), pedTopY - 0.15 * S, 0.12 * S], 0.08 * S, matIron, { embed: 0.05 * S, radialSeg: 8 }));
    animGroup.add(makeStrutBetween('chimney_conduit_pipe_b', [-(L.pedW * 0.5 + 0.24 * S), pedBaseY + 2.0 * S, 0.58 * S], [-(L.pedW * 0.5 + 0.24 * S), pedTopY - 0.15 * S, 0.58 * S], 0.08 * S, matIron, { embed: 0.05 * S, radialSeg: 8 }));

    // 2. Main Tapered Smokestack Shaft (Watertight Lathe with Hollow Dark Soot Throat)
    const crownY = L.shaftBotY + L.shaftH;
    const shaftPts = [[0, L.shaftBotY - 0.12 * S], [L.rShaftBot + 0.18 * S, L.shaftBotY - 0.12 * S], [L.rShaftBot + 0.14 * S, L.shaftBotY + 0.35 * S]];
    const shaftSteps = 10;
    for (let si = 0; si <= shaftSteps; si++) {
        const t = si / shaftSteps;
        shaftPts.push([evalShaftRadius(t), L.shaftBotY + 0.40 * S + (L.shaftH - 1.10 * S) * t]);
    }
    shaftPts.push(
        [L.rCrown * 0.94, crownY - 0.62 * S],
        [L.rCrown, crownY - 0.34 * S],
        [L.rCrown, crownY + 0.12 * S],
        [L.rCrown - 0.16 * S, crownY + 0.26 * S],
        [L.rBore + 0.08 * S, crownY + 0.22 * S],
        [L.rBore, crownY + 0.08 * S],
        [L.rBore * 0.90, crownY - 1.55 * S],
        [0, crownY - 1.55 * S]
    );
    const shaftGeo = makeLatheProfile(shaftPts, lodSeg(24, 14), null, 45);
    const mainShaft = markNamedPart(makeMesh('chimney_main_shaft', shaftGeo, matMasonry));
    animGroup.add(mainShaft);
    shaftGeo.dispose();

    // Inner dark soot liner ring near top throat for crisp top-down contrast
    const sootPts = [
        [0, crownY - 1.50 * S],
        [L.rBore - 0.04 * S, crownY - 1.50 * S],
        [L.rBore - 0.02 * S, crownY + 0.04 * S],
        [0, crownY - 1.48 * S]
    ];
    const sootGeo = makeLatheProfile(sootPts, lodSeg(18, 12));
    animGroup.add(makeMesh('chimney_flue_soot_throat', sootGeo, matSoot, false));
    sootGeo.dispose();

    // 3. Riveted Iron Tension Bands & Painted Aviation Warning Stripes
    const bandFracs = [0.12, 0.27, 0.42, 0.57, 0.72, 0.90];
    for (let bi = 0; bi < bandFracs.length; bi++) {
        const t = bandFracs[bi];
        const by = L.shaftBotY + 0.40 * S + (L.shaftH - 1.10 * S) * t;
        const rOut = evalShaftRadius(t) + 0.08 * S;
        const rIn = Math.max(0.2, evalShaftRadius(t) - 0.05 * S);
        const bh = 0.28 * S;
        const bGeo = makeLatheProfile([
            [rIn, by - bh * 0.5],
            [rOut, by - bh * 0.5],
            [rOut + 0.03 * S, by - bh * 0.25],
            [rOut + 0.03 * S, by + bh * 0.25],
            [rOut, by + bh * 0.5],
            [rIn, by + bh * 0.5],
            [rIn, by - bh * 0.5]
        ], lodSeg(24, 14));
        animGroup.add(makeMesh(`chimney_tension_band_${bi + 1}`, bGeo, matIron));
        bGeo.dispose();
    }

    const stripeFracs = [0.64, 0.81];
    for (let si = 0; si < stripeFracs.length; si++) {
        const t0 = stripeFracs[si] - 0.035;
        const t1 = stripeFracs[si] + 0.035;
        const y0 = L.shaftBotY + 0.40 * S + (L.shaftH - 1.10 * S) * t0;
        const y1 = L.shaftBotY + 0.40 * S + (L.shaftH - 1.10 * S) * t1;
        const r0 = evalShaftRadius(t0) + 0.035 * S;
        const r1 = evalShaftRadius(t1) + 0.035 * S;
        const rIn0 = evalShaftRadius(t0) - 0.04 * S;
        const rIn1 = evalShaftRadius(t1) - 0.04 * S;
        const wGeo = makeLatheProfile([
            [rIn0, y0], [r0, y0], [r1, y1], [rIn1, y1], [rIn0, y0]
        ], lodSeg(24, 14));
        animGroup.add(makeMesh(`chimney_warning_stripe_${si + 1}`, wGeo, matWarning));
        wGeo.dispose();
    }

    // 4. Crown Aviation Beacons & Asymmetric Lightning Arrester Mast
    const beaconPodGeo = makeRoundedBox(0.32 * S, 0.44 * S, 0.32 * S, 0.05 * S, 1, 2.4);
    const beaconDomeGeo = new THREE.SphereGeometry(0.18 * S, 10, 8);
    for (let ai = 0; ai < 4; ai++) {
        const ang = ai * Math.PI * 0.5;
        const bx = Math.cos(ang) * (L.rCrown - 0.14 * S);
        const bz = Math.sin(ang) * (L.rCrown - 0.14 * S);
        const pod = makeMesh(`chimney_beacon_pod_${ai + 1}`, beaconPodGeo, matIron);
        pod.position.set(bx, crownY + 0.42 * S, bz);
        const dome = makeMesh(`chimney_aviation_beacon_${ai + 1}`, beaconDomeGeo, matGlow, false);
        dome.position.set(bx, crownY + 0.72 * S, bz);
        animGroup.add(pod, dome);
    }
    beaconPodGeo.dispose();
    beaconDomeGeo.dispose();

    const rodX = -(L.rCrown - 0.10 * S);
    animGroup.add(markNamedPart(makeStrutBetween('chimney_lightning_rod', [rodX, crownY - 0.18 * S, 0], [rodX, crownY + 2.65 * S, 0], [0.075 * S, 0.025 * S], matSteel, { embed: 0.05 * S, radialSeg: 8 })));
    animGroup.add(makeStrutBetween('chimney_lightning_brace_f', [rodX, crownY + 0.85 * S, 0], [-(L.rCrown * 0.72), crownY + 0.12 * S, 0.42 * S], 0.035 * S, matSteel, { embed: 0.04 * S, radialSeg: 6 }));
    animGroup.add(makeStrutBetween('chimney_lightning_brace_b', [rodX, crownY + 0.85 * S, 0], [-(L.rCrown * 0.72), crownY + 0.12 * S, -0.42 * S], 0.035 * S, matSteel, { embed: 0.04 * S, radialSeg: 6 }));

    // 5. Optional Elevated Maintenance Catwalk & Caged Service Ladder
    if (hasCatwalkAndLadder) {
        const catY = L.shaftBotY + 0.40 * S + (L.shaftH - 1.10 * S) * L.catwalkT;
        const rCatIn = evalShaftRadius(L.catwalkT) - 0.05 * S;
        const rCatOut = evalShaftRadius(L.catwalkT) + 0.96 * S;

        const deckGeo = makeLatheProfile([
            [rCatIn, catY - 0.09 * S],
            [rCatOut, catY - 0.09 * S],
            [rCatOut, catY + 0.09 * S],
            [rCatIn, catY + 0.09 * S],
            [rCatIn, catY - 0.09 * S]
        ], lodSeg(24, 14));
        animGroup.add(markNamedPart(makeMesh('chimney_catwalk_deck', deckGeo, matSteel)));
        deckGeo.dispose();

        // Handrail rings (top & mid)
        for (const [ri, ryOff] of [[1, 0.56 * S], [2, 1.08 * S]]) {
            const railPts = [];
            const rSegs = lodSeg(24, 14);
            for (let k = 0; k <= rSegs; k++) {
                const a = (k / rSegs) * Math.PI * 2;
                railPts.push([Math.cos(a) * (rCatOut - 0.06 * S), catY + ryOff, Math.sin(a) * (rCatOut - 0.06 * S)]);
            }
            const railGeo = makeTaperedTube(railPts, 0.042 * S, rSegs, 6, { closed: true });
            animGroup.add(makeMesh(`chimney_catwalk_rail_${ri}`, railGeo, matIron));
            railGeo.dispose();
        }

        // 8 knee braces & handrail posts
        for (let ci = 0; ci < 8; ci++) {
            const a = (ci / 8) * Math.PI * 2;
            const c = Math.cos(a);
            const sn = Math.sin(a);
            const rWallLow = evalShaftRadius(L.catwalkT - 0.07) - 0.03 * S;
            animGroup.add(makeStrutBetween(
                `chimney_catwalk_brace_${ci + 1}`,
                [c * rWallLow, catY - 1.15 * S, sn * rWallLow],
                [c * (rCatOut - 0.14 * S), catY - 0.04 * S, sn * (rCatOut - 0.14 * S)],
                0.065 * S, matIron, { embed: 0.06 * S, radialSeg: 6 }
            ));
            animGroup.add(makeStrutBetween(
                `chimney_catwalk_post_${ci + 1}`,
                [c * (rCatOut - 0.06 * S), catY + 0.04 * S, sn * (rCatOut - 0.06 * S)],
                [c * (rCatOut - 0.06 * S), catY + 1.12 * S, sn * (rCatOut - 0.06 * S)],
                0.045 * S, matIron, { embed: 0.04 * S, radialSeg: 6 }
            ));
        }

        // Vertical caged ladder climbing along -X side from pedestal cornice to catwalk
        const ladBotY = pedTopY + 0.12 * S;
        const ladTopY = catY + 0.10 * S;
        const ladBotX = -(evalShaftRadius(0.02) + 0.24 * S);
        const ladTopX = -(evalShaftRadius(L.catwalkT) + 0.24 * S);
        const halfRail = 0.26 * S;

        animGroup.add(markNamedPart(makeStrutBetween('chimney_ladder_rail_f', [ladBotX, ladBotY, halfRail], [ladTopX, ladTopY, halfRail], 0.048 * S, matSteel, { embed: 0.06 * S, radialSeg: 6 })));
        animGroup.add(makeStrutBetween('chimney_ladder_rail_b', [ladBotX, ladBotY, -halfRail], [ladTopX, ladTopY, -halfRail], 0.048 * S, matSteel, { embed: 0.06 * S, radialSeg: 6 }));

        const rungCount = 12;
        for (let ri = 0; ri < rungCount; ri++) {
            const u = (ri + 0.5) / rungCount;
            const ry = ladBotY + (ladTopY - ladBotY) * u;
            const rx = ladBotX + (ladTopX - ladBotX) * u;
            animGroup.add(makeStrutBetween(`chimney_ladder_rung_${ri + 1}`, [rx, ry, -halfRail], [rx, ry, halfRail], 0.032 * S, matSteel, { embed: 0.03 * S, radialSeg: 6 }));
            if (ri % 3 === 1) {
                const wallX = -(evalShaftRadius(u * L.catwalkT) - 0.06 * S);
                animGroup.add(makeStrutBetween(`chimney_ladder_standoff_${ri + 1}`, [rx, ry, 0], [wallX, ry, 0], 0.042 * S, matIron, { embed: 0.05 * S, radialSeg: 6 }));
            }
        }

        // 4 safety cage hoops on upper ladder
        for (let hi = 0; hi < 4; hi++) {
            const u = 0.36 + hi * 0.18;
            const hy = ladBotY + (ladTopY - ladBotY) * u;
            const hx = ladBotX + (ladTopX - ladBotX) * u;
            const hoopPts = [];
            for (let k = 0; k <= 8; k++) {
                const a = -Math.PI * 0.5 + (k / 8) * Math.PI;
                hoopPts.push([hx - Math.cos(a) * 0.52 * S, hy, Math.sin(a) * 0.42 * S]);
            }
            const hoopGeo = makeTaperedTube(hoopPts, 0.032 * S, 8, 6);
            animGroup.add(makeMesh(`chimney_ladder_cage_${hi + 1}`, hoopGeo, matIron));
            hoopGeo.dispose();
        }
    }

    // 6. Optional Asymmetric Side Boiler Flue Intake Manifold (+X Hero Accent)
    if (hasSideFlueManifold) {
        const flueStartX = L.pedW * 0.42;
        const flueLen = L.flueEndX - flueStartX;
        const flueGeo = makeLatheProfile([
            [0, 0],
            [L.rFlue * 1.18, 0],
            [L.rFlue * 1.18, 0.24 * S],
            [L.rFlue, 0.28 * S],
            [L.rFlue, flueLen * 0.46],
            [L.rFlue * 1.14, flueLen * 0.48],
            [L.rFlue * 1.14, flueLen * 0.54],
            [L.rFlue, flueLen * 0.56],
            [L.rFlue, flueLen - 0.26 * S],
            [L.rFlue * 1.24, flueLen - 0.24 * S],
            [L.rFlue * 1.24, flueLen],
            [L.rFlue * 0.84, flueLen],
            [L.rFlue * 0.82, flueLen - 0.45 * S],
            [0, flueLen - 0.45 * S]
        ], lodSeg(20, 12));
        flueGeo.rotateZ(-Math.PI * 0.5);
        const flueDuct = markNamedPart(makeMesh('chimney_side_flue_duct', flueGeo, matIron));
        flueDuct.position.set(flueStartX, L.flueY, 0);
        animGroup.add(flueDuct);
        flueGeo.dispose();

        // Heavy steel A-frame pipe cradle grounded to the foundation slab
        const cradleX = flueStartX + flueLen * 0.68;
        animGroup.add(makeStrutBetween('chimney_flue_leg_f', [cradleX, L.slabH - 0.04 * S, 1.05 * S], [cradleX, L.flueY - L.rFlue * 0.72, 0.52 * S], 0.14 * S, matSteel, { embed: 0.06 * S, radialSeg: 8 }));
        animGroup.add(makeStrutBetween('chimney_flue_leg_b', [cradleX, L.slabH - 0.04 * S, -1.05 * S], [cradleX, L.flueY - L.rFlue * 0.72, -0.52 * S], 0.14 * S, matSteel, { embed: 0.06 * S, radialSeg: 8 }));
        animGroup.add(makeStrutBetween('chimney_flue_crossbrace', [cradleX, L.slabH + 1.45 * S, -0.82 * S], [cradleX, L.slabH + 1.45 * S, 0.82 * S], 0.09 * S, matIron, { embed: 0.04 * S, radialSeg: 6 }));

        // Circular Pressure Gauge Boss + 256px Dial Decal on +Z side of flue
        const gaugeGeo = makeLatheProfile([
            [0, 0], [L.rGauge, 0], [L.rGauge, 0.18 * S], [L.rGauge * 0.90, 0.22 * S], [0, 0.22 * S]
        ], 16);
        gaugeGeo.rotateX(Math.PI * 0.5);
        const gaugeMesh = markNamedPart(makeMesh('chimney_flue_gauge_housing', gaugeGeo, matSteel));
        gaugeMesh.position.set(flueStartX + flueLen * 0.34, L.flueY + 0.10 * S, L.rFlue - 0.04 * S);
        animGroup.add(gaugeMesh);
        gaugeGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_ch_pressure_dial', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            const rad = w * 0.44;
            ctx2d.fillStyle = '#F2EFE6';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#2B3038';
            ctx2d.lineWidth = 10;
            ctx2d.stroke();
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.15, Math.PI * 0.28);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#1E2228';
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.42);
            ctx2d.stroke();
            ctx2d.fillStyle = '#2B3038';
            ctx2d.font = 'bold 28px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', cx, cy + rad * 0.48, w * 0.6);
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.06, nightEmissive: '#FFF4DC', nightEmissiveIntensity: 0.45 });
        const dialDiameter = L.rGauge * 1.72;
        mountSurfaceDecal('chimney_flue_gauge_dial', gaugeMesh, matGaugeDial, [dialDiameter, dialDiameter], {
            face: '+z', shape: 'circle', surfaceOffset: 0.012 * S, parent: animGroup
        });
    }

    // 7. Base Uplight Floodlight Stanchions (Strictly Clamped on Foundation Slab)
    const floodGeo = makeRoundedBox(0.52 * S, 0.76 * S, 0.52 * S, 0.07 * S, 1, 2.4);
    const lensGeo = makeRoundedBox(0.36 * S, 0.26 * S, 0.14 * S, 0.03 * S, 1, 2.4);
    for (const [fx, fz] of [[-0.86, 0.86], [0.86, 0.86], [-0.86, -0.86], [0.86, -0.86]]) {
        const tag = `${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
        const flood = makeMesh(`chimney_floodlight_${tag}`, floodGeo, matIron);
        placeOnPlinth(flood, slab, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
        animGroup.add(flood);

        const lens = makeMesh(`chimney_flood_lens_${tag}`, lensGeo, matGlow, false);
        lens.position.set(flood.position.x, flood.position.y + 0.34 * S, flood.position.z);
        lens.lookAt(0, L.shaftBotY + 3.0 * S, 0);
        animGroup.add(lens);
    }
    floodGeo.dispose();
    lensGeo.dispose();

    // 8. Standard Hardware Sockets & Analytical Architecture Colliders
    addSocket('front_entry', animGroup, [0, L.slabH + L.plinthH, L.pedW * 0.5 + 0.52 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, crownY + 0.35 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    if (hasSideFlueManifold) {
        addSocket('flue_inlet', animGroup, [L.flueEndX, L.flueY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    }

    addAutoCollider([slab, plinth, pedestal], { name: 'col_chimney_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(mainShaft, { name: 'col_chimney_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });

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