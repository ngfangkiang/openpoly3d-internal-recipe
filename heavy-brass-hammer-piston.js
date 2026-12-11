// Asset: heavy_brass_hammer_piston | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Heavy vertical brass steam-forging hammer piston with spinning flywheel, prismatic ram & optional manifold

export const meta = {
    id: 'heavy_brass_hammer_piston',
    name: 'Heavy Brass Hammer Piston',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'prismatic_piston', 'pipe_ports'],
    sceneTags: ['steampunk', 'brass', 'hammer', 'piston', 'forge', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_brass', options: ['imperial_brass', 'oxidized_copper', 'foundry_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pistonStroke: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        flywheelTeeth: { type: 'number', group: 'proportion', default: 14, min: 10, max: 18, step: 2 },
        hasSteamManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Brass Forge',
            values: { colorway: 'imperial_brass', accentColor: '', pistonStroke: 0.35, flywheelTeeth: 14, hasSteamManifold: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Foundry Press',
            values: { colorway: 'foundry_iron', accentColor: '', pistonStroke: 0.0, flywheelTeeth: 10, hasSteamManifold: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Cocked Heavy Drop-Hammer',
            values: { colorway: 'imperial_brass', accentColor: '#FF9E2C', pistonStroke: 0.85, flywheelTeeth: 18, hasSteamManifold: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Steam Overdrive',
            values: { colorway: 'oxidized_copper', accentColor: '#00E5FF', pistonStroke: 0.55, flywheelTeeth: 14, hasSteamManifold: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Copper Ram',
            values: { colorway: 'oxidized_copper', accentColor: '#FF3B6B', pistonStroke: 0.15, flywheelTeeth: 16, hasSteamManifold: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['steampunk_boiler_generator', 'brass_pressure_manifold', 'clockwork_crane_hoist', 'foundry_slag_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_brass', 'oxidized_copper', 'foundry_iron'], 'imperial_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pistonStroke = clamp(options.pistonStroke, 0.0, 1.0, 0.35);
    const flywheelTeeth = clampInt(options.flywheelTeeth, 10, 18, 14);
    const hasSteamManifold = options.hasSteamManifold !== undefined ? Boolean(options.hasSteamManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pistonStroke, flywheelTeeth, hasSteamManifold, nightMode, scale: S });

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
        imperial_brass: { brass: '#D4A24C', iron: '#3A414A', steel: '#B8C4D0', base: '#2B3038', glow: '#FF9E2C' },
        oxidized_copper: { brass: '#C47451', iron: '#2F484A', steel: '#B5C2CC', base: '#242B2D', glow: '#00E5FF' },
        foundry_iron: { brass: '#B69156', iron: '#2D323A', steel: '#9AA6B2', base: '#20242A', glow: '#FF5A36' }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.56 * S,
        baseH: 0.18 * S,
        baseD: 1.16 * S,
        anvilW: 0.62 * S,
        anvilH: 0.42 * S,
        anvilD: 0.56 * S,
        anvilTopY: 0.60 * S,
        colX: 0.54 * S,
        colW: 0.22 * S,
        colD: 0.54 * S,
        crownY: 1.62 * S,
        crownH: 0.24 * S,
        crownD: 0.58 * S,
        cylBaseY: 1.72 * S,
        cylH: 0.88 * S,
        rCyl: 0.30 * S,
        hammerW: 0.64 * S,
        hammerH: 0.34 * S,
        hammerD: 0.50 * S,
        dieH: 0.06 * S,
        pistonRestY: 0.675 * S,
        maxStroke: 0.42 * S,
        rRod: 0.085 * S,
        flywheelY: 1.08 * S,
        rFlywheel: 0.42 * S,
        rGauge: 0.125 * S,
        rValve: 0.16 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_piston_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matIron = makeMat('mat_piston_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_piston_brass', 'primary_surface', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: 'subtle'
    });
    const matBrassSpin = makeMat('mat_piston_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matSteel = makeMat('mat_piston_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_piston_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_piston_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_piston_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_piston_base) matByName.mat_piston_base.color.set(p.base);
        if (matByName.mat_piston_iron) matByName.mat_piston_iron.color.set(p.iron);
        if (matByName.mat_piston_brass) matByName.mat_piston_brass.color.set(p.brass);
        if (matByName.mat_piston_brass_spin) matByName.mat_piston_brass_spin.color.set(p.brass);
        if (matByName.mat_piston_steel) matByName.mat_piston_steel.color.set(p.steel);
        if (matByName.mat_piston_glow) {
            matByName.mat_piston_glow.color.set(g);
            setDayEmissive(matByName.mat_piston_glow, g, 0.32);
            setNightEmissive(matByName.mat_piston_glow, g, 1.55);
        }
    });

    // 1. Heavy Concrete & Cast-Iron Plinth Base
    const basePlinth = markNamedPart(makeMesh(
        'piston_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smoothness)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const rubberPad = makeMesh(
        'piston_damping_pad',
        makeRoundedBox(L.baseW - 0.14 * S, 0.035 * S, L.baseD - 0.14 * S, 0.012 * S, 2, L.smoothness),
        matRubber
    );
    rubberPad.position.set(0, L.baseH + 0.014 * S, 0);
    animGroup.add(rubberPad);

    const anchorBoltGeo = makeLatheProfile([
        [0, 0], [0.045 * S, 0], [0.045 * S, 0.025 * S], [0.032 * S, 0.03 * S], [0.032 * S, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(8, 6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`piston_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH - 0.008 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // 2. Central Forging Anvil Pedestal
    const anvilBody = markNamedPart(makeMesh(
        'piston_anvil_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.anvilW, L.anvilH - 0.04 * S, L.anvilD, 0.032 * S, 2, L.smoothness, 0.88)),
        matIron
    ));
    anvilBody.position.set(0, L.baseH + (L.anvilH - 0.04 * S) * 0.5 + 0.015 * S, 0);
    animGroup.add(anvilBody);

    const anvilFace = markNamedPart(makeMesh(
        'piston_anvil_face',
        bakeConvexEdgeHighlight(makeRoundedBox(L.anvilW * 0.86, 0.055 * S, L.anvilD * 0.86, 0.014 * S, 2, L.smoothness)),
        matSteel
    ));
    anvilFace.position.set(0, L.anvilTopY - 0.025 * S, 0);
    animGroup.add(anvilFace);

    const anvilFrontRecess = makeMesh(
        'piston_anvil_front_bay',
        makeRecessedPanel(0.36 * S, 0.22 * S, 0.045 * S, 0.032 * S, 0.024 * S, 0.008 * S, { face: '+z' }),
        matBrass
    );
    anvilFrontRecess.position.set(0, L.baseH + 0.20 * S, L.anvilD * 0.47);
    animGroup.add(anvilFrontRecess);

    // 3. Twin Heavy A-Frame Gantry Columns & Inner Steel Guide Rails
    const colH = L.crownY - L.baseH + 0.04 * S;
    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colD, 0.028 * S, 2, L.smoothness, 0.90));
    const railGeo = makeRoundedBox(0.065 * S, colH - 0.14 * S, 0.14 * S, 0.010 * S, 2, L.smoothness);
    const footShoeGeo = makeRoundedBox(L.colW + 0.08 * S, 0.09 * S, L.colD + 0.10 * S, 0.018 * S, 2, L.smoothness);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const col = markNamedPart(makeMesh(`piston_gantry_col_${tag}`, colGeo, matIron));
        col.position.set(sgn * L.colX, L.baseH + colH * 0.5 - 0.02 * S, 0);
        animGroup.add(col);

        const shoe = makeMesh(`piston_col_shoe_${tag}`, footShoeGeo, matBrass);
        shoe.position.set(sgn * L.colX, L.baseH + 0.05 * S, 0);
        animGroup.add(shoe);

        const rail = makeMesh(`piston_guide_rail_${tag}`, railGeo, matSteel);
        rail.position.set(sgn * (L.colX - L.colW * 0.5 - 0.012 * S), L.baseH + colH * 0.5, 0);
        animGroup.add(rail);

        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `piston_col_buttress_${tag}_${sz > 0 ? 'f' : 'b'}`,
                [sgn * (L.colX + 0.02 * S), L.baseH + 0.04 * S, sz * (L.baseD * 0.36)],
                [sgn * (L.colX - 0.01 * S), L.baseH + 0.52 * S, sz * (L.colD * 0.34)],
                [0.045 * S, 0.036 * S],
                matIron,
                { embed: 0.02 * S, parent: animGroup }
            );
        }
    }
    colGeo.dispose();
    railGeo.dispose();
    footShoeGeo.dispose();

    // 4. Heavy Crown Crosshead Bridge & Hazard Nameplate
    const crownW = L.colX * 2 + L.colW + 0.12 * S;
    const crownBridge = markNamedPart(makeMesh(
        'piston_crown_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(crownW, L.crownH, L.crownD, 0.03 * S, 2, L.smoothness)),
        matIron
    ));
    crownBridge.position.set(0, L.crownY, 0);
    animGroup.add(crownBridge);

    const crownTrim = makeMesh(
        'piston_crown_brass_band',
        makeRoundedBox(crownW + 0.02 * S, 0.055 * S, L.crownD + 0.02 * S, 0.012 * S, 2, L.smoothness),
        matBrass
    );
    crownTrim.position.set(0, L.crownY + L.crownH * 0.32, 0);
    animGroup.add(crownTrim);

    const matCrownStencil = makeCanvasDecal('mat_piston_crown_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.fillRect(0, 0, w, 18);
        ctx2d.fillRect(0, h - 18, w, 18);
        ctx2d.fillStyle = '#1E222A';
        for (let x = -h; x < w + h; x += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 16, 0); ctx2d.lineTo(x + 4, 18); ctx2d.lineTo(x - 12, 18);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 18); ctx2d.lineTo(x + 16, h - 18); ctx2d.lineTo(x + 4, h); ctx2d.lineTo(x - 12, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2D08A';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FORGE 400T', w * 0.5, h * 0.52, w * 0.86);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.35 });

    mountSurfaceDecal('piston_crown_stencil', crownBridge, matCrownStencil, [0.58 * S, 0.16 * S], {
        face: '+z', offsetUV: [0, -0.015 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Status Beacon Lantern on Crown (+X top corner)
    const beaconX = L.colX - 0.02 * S;
    const beaconBaseY = L.crownY + L.crownH * 0.5 - 0.01 * S;
    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.08 * S, 0], [0.08 * S, 0.04 * S], [0.06 * S, 0.065 * S], [0, 0.065 * S]
    ], lodSeg(12, 8));
    const beaconBase = makeMesh('piston_beacon_base', beaconBaseGeo, matBrass);
    beaconBase.position.set(beaconX, beaconBaseY, 0.10 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCore = makeMesh('piston_beacon_core', new THREE.SphereGeometry(0.052 * S, lodSeg(12, 8), lodSeg(8, 6)), matGlow, false);
    beaconCore.position.set(beaconX, beaconBaseY + 0.105 * S, 0.10 * S);
    animGroup.add(beaconCore);

    const beaconGlass = makeMesh('piston_beacon_glass', new THREE.SphereGeometry(0.072 * S, lodSeg(12, 8), lodSeg(8, 6)), matGlass, false);
    beaconGlass.position.set(beaconX, beaconBaseY + 0.105 * S, 0.10 * S);
    animGroup.add(beaconGlass);

    // 5. Overhead Heavy Brass Steam Cylinder & Sight Glass
    const cylGeo = makeLatheProfile([
        [0, 0],
        [L.rCyl * 1.24, 0],
        [L.rCyl * 1.24, 0.075 * S],
        [L.rCyl * 1.02, 0.095 * S],
        [L.rCyl * 1.00, 0.22 * S],
        [L.rCyl * 1.12, 0.24 * S],
        [L.rCyl * 1.12, 0.29 * S],
        [L.rCyl * 1.00, 0.31 * S],
        [L.rCyl * 1.00, 0.44 * S],
        [L.rCyl * 1.12, 0.46 * S],
        [L.rCyl * 1.12, 0.51 * S],
        [L.rCyl * 1.00, 0.53 * S],
        [L.rCyl * 1.00, 0.72 * S],
        [L.rCyl * 1.24, 0.74 * S],
        [L.rCyl * 1.24, 0.81 * S],
        [L.rCyl * 0.96, 0.85 * S],
        [L.rCyl * 0.62, L.cylH],
        [0, L.cylH]
    ], lodSeg(20, 14));
    const steamCyl = markNamedPart(makeMesh('piston_brass_cylinder', bakeConvexEdgeHighlight(cylGeo), matBrass));
    steamCyl.position.set(0, L.cylBaseY, 0);
    animGroup.add(steamCyl);

    // Top Steam Relief Whistle Spire
    const spireGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.045 * S], [0.055 * S, 0.065 * S],
        [0.055 * S, 0.18 * S], [0.085 * S, 0.21 * S], [0.045 * S, 0.26 * S], [0, 0.28 * S]
    ], lodSeg(14, 10));
    const reliefSpire = markNamedPart(makeMesh('piston_relief_whistle', spireGeo, matSteel));
    reliefSpire.position.set(0, L.cylBaseY + L.cylH - 0.02 * S, 0);
    animGroup.add(reliefSpire);
    spireGeo.dispose();

    // Cylinder Flange Bolts (8 around upper & lower rims)
    const rivetGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.036 * S, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const bx = Math.cos(ang) * (L.rCyl * 1.14);
        const bz = Math.sin(ang) * (L.rCyl * 1.14);
        const bTop = makeMesh(`piston_cyl_bolt_t_${i + 1}`, rivetGeo, matSteel);
        bTop.position.set(bx, L.cylBaseY + 0.82 * S, bz);
        animGroup.add(bTop);
    }
    rivetGeo.dispose();

    // Front Pressure Sight-Glass Assembly on Brass Cylinder
    const sgZ = L.rCyl + 0.038 * S;
    const sgY = L.cylBaseY + 0.42 * S;
    const sgCore = makeMesh('piston_sightglass_core', new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.34 * S, 10), matGlow, false);
    sgCore.position.set(0, sgY, sgZ);
    const sgTube = makeMesh('piston_sightglass_tube', new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.36 * S, 12), matGlass, false);
    sgTube.position.set(0, sgY, sgZ);
    const sgCapGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.045 * S], [0, 0.045 * S]], 10);
    const sgCapBot = makeMesh('piston_sightglass_cap_b', sgCapGeo, matIron);
    sgCapBot.position.set(0, sgY - 0.20 * S, sgZ - 0.01 * S);
    const sgCapTop = makeMesh('piston_sightglass_cap_t', sgCapGeo, matIron);
    sgCapTop.position.set(0, sgY + 0.16 * S, sgZ - 0.01 * S);
    animGroup.add(sgCore, sgTube, sgCapBot, sgCapTop);
    sgCapGeo.dispose();

    // Cylinder Lower Gland Collar (Rod Seal)
    const glandGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.05 * S], [0.13 * S, 0.07 * S], [0.13 * S, 0.13 * S], [0, 0.13 * S]
    ], lodSeg(14, 10));
    const glandCollar = makeMesh('piston_gland_collar', glandGeo, matBrass);
    glandCollar.position.set(0, L.crownY - L.crownH * 0.5 - 0.09 * S, 0);
    animGroup.add(glandCollar);
    glandGeo.dispose();

    // 6. Articulated Vertical Hammer Piston (Prismatic Slide along +Y)
    const pistonPivot = markNamedPart(mountPivotAtLocal('piston_pivot', animGroup, [0, L.pistonRestY, 0], {
        role: 'piston_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [0, L.maxStroke] },
        defaultOpenRatio: 0.35
    }));
    const pistonOffset = makeOffsetGroup(pistonPivot, 'piston_offset', { pos: [0, pistonStroke * L.maxStroke, 0] });

    const hammerHead = markNamedPart(makeMesh(
        'piston_hammer_head',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hammerW, L.hammerH, L.hammerD, 0.036 * S, 2, L.smoothness)),
        matBrass
    ));
    hammerHead.position.set(0, L.hammerH * 0.5, 0);
    pistonOffset.add(hammerHead);

    const hammerDie = markNamedPart(makeMesh(
        'piston_striking_die',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hammerW * 0.82, L.dieH, L.hammerD * 0.82, 0.012 * S, 2, L.smoothness, 0.92)),
        matSteel
    ));
    hammerDie.position.set(0, -L.dieH * 0.42, 0);
    pistonOffset.add(hammerDie);

    const strapGeo = makeRoundedBox(L.hammerW + 0.03 * S, 0.052 * S, L.hammerD + 0.03 * S, 0.012 * S, 2, L.smoothness);
    for (const fy of [0.24, 0.76]) {
        const strap = makeMesh(`piston_hammer_strap_${fy > 0.5 ? 't' : 'b'}`, strapGeo, matIron);
        strap.position.set(0, L.hammerH * fy, 0);
        pistonOffset.add(strap);
    }
    strapGeo.dispose();

    // Side Guide Shoes wrapping inner gantry rails
    const guideShoeGeo = makeRoundedBox(0.095 * S, L.hammerH * 0.86, 0.22 * S, 0.016 * S, 2, L.smoothness);
    for (const sgn of [-1, 1]) {
        const gShoe = makeMesh(`piston_guide_shoe_${sgn > 0 ? 'l' : 'r'}`, guideShoeGeo, matIron);
        gShoe.position.set(sgn * (L.hammerW * 0.5 + 0.025 * S), L.hammerH * 0.5, 0);
        pistonOffset.add(gShoe);
    }
    guideShoeGeo.dispose();

    // Machined Steel Piston Rod (stays deeply embedded in cylinder across full 0..1 stroke)
    const rodLen = 0.90 * S;
    const rodGeo = makeLatheProfile([
        [0, 0], [L.rRod * 1.45, 0], [L.rRod * 1.45, 0.05 * S],
        [L.rRod, 0.07 * S], [L.rRod, rodLen], [0, rodLen]
    ], lodSeg(16, 10));
    const pistonRod = markNamedPart(makeMesh('piston_steel_rod', rodGeo, matSteel));
    pistonRod.position.set(0, L.hammerH - 0.02 * S, 0);
    pistonOffset.add(pistonRod);
    rodGeo.dispose();

    // 7. Side Heavy Brass Flywheel Cog (-X side, radial_x AO, spinning on X axis)
    const bearingX = -L.colX - L.colW * 0.5;
    const bearingGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.15 * S, 0.06 * S], [0.11 * S, 0.09 * S], [0.11 * S, 0.16 * S], [0, 0.16 * S]
    ], lodSeg(14, 10));
    bearingGeo.rotateZ(Math.PI * 0.5);
    const bearingHousing = makeMesh('piston_flywheel_bearing', bearingGeo, matIron);
    bearingHousing.position.set(bearingX + 0.03 * S, L.flywheelY, 0);
    animGroup.add(bearingHousing);
    bearingGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-L.colX - 0.24 * S, L.flywheelY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(flywheelTeeth, L.rFlywheel, L.rFlywheel * 0.81, 0.46),
        0.11 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('piston_flywheel_cog', cogGeo, matBrassSpin)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.095 * S], [0.125 * S, -0.095 * S], [0.125 * S, 0.095 * S], [0, 0.095 * S]
    ], lodSeg(14, 10));
    hubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('piston_flywheel_hub', hubGeo, matIron));
    hubGeo.dispose();

    const spokeGeo = makeRoundedBox(0.065 * S, L.rFlywheel * 1.48, 0.055 * S, 0.010 * S, 1, L.smoothness);
    const spokeA = makeMesh('piston_flywheel_spoke_a', spokeGeo, matBrassSpin);
    const spokeB = makeMesh('piston_flywheel_spoke_b', spokeGeo, matBrassSpin);
    spokeB.rotation.x = Math.PI * 0.5;
    gearPivot.add(spokeA, spokeB);
    spokeGeo.dispose();

    // 8. Rear Condenser Tank & Exhaust Stack (Back-3/4 & Top-Down Detail)
    const condGeo = makeLatheProfile([
        [0, 0], [0.20 * S, 0], [0.22 * S, 0.06 * S], [0.22 * S, 0.68 * S],
        [0.19 * S, 0.74 * S], [0.12 * S, 0.78 * S], [0, 0.78 * S]
    ], lodSeg(16, 10));
    const condenserTank = markNamedPart(makeMesh('piston_rear_condenser', condGeo, matIron));
    condenserTank.position.set(0, L.baseH + 0.01 * S, -0.34 * S);
    animGroup.add(condenserTank);
    condGeo.dispose();

    const exhaustPipeGeo = makeTaperedTube([
        [0, L.baseH + 0.72 * S, -0.34 * S],
        [0, L.crownY - 0.16 * S, -0.36 * S],
        [0, L.cylBaseY + 0.34 * S, -0.36 * S],
        [0, L.cylBaseY + 0.36 * S, -L.rCyl + 0.04 * S]
    ], [0.065 * S, 0.06 * S, 0.058 * S, 0.062 * S], lodSeg(16, 10), lodSeg(10, 8));
    animGroup.add(makeMesh('piston_rear_exhaust_pipe', exhaustPipeGeo, matBrass));
    exhaustPipeGeo.dispose();

    const finGeo = makeRoundedBox(0.32 * S, 0.026 * S, 0.06 * S, 0.006 * S, 1, L.smoothness);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`piston_rear_fin_${f + 1}`, finGeo, matBrass);
        fin.position.set(0, L.baseH + 0.22 * S + f * 0.18 * S, -0.54 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 9. Standard Side Flanged Pipe Ports (OD = 0.25m scaled)
    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.045 * S], [0.125 * S, 0.045 * S], [0.125 * S, 0.16 * S], [0, 0.16 * S]
    ], lodSeg(14, 10));
    const portLeft = makeMesh('piston_pipe_port_a', portFlangeGeo, matIron);
    portLeft.rotation.z = Math.PI * 0.5;
    portLeft.position.set(-L.colX - L.colW * 0.5 + 0.02 * S, 0.44 * S, -0.14 * S);
    animGroup.add(portLeft);

    const portRight = makeMesh('piston_pipe_port_b', portFlangeGeo, matIron);
    portRight.rotation.z = -Math.PI * 0.5;
    portRight.position.set(L.colX + L.colW * 0.5 - 0.02 * S, 0.44 * S, 0);
    animGroup.add(portRight);
    portFlangeGeo.dispose();

    // 10. Optional Steam Manifold, Pressure Gauge Pod & Rotary Valve Wheel (+X side)
    if (hasSteamManifold) {
        const pipeX = L.colX + L.colW * 0.5 + 0.14 * S;
        const manifoldPipeGeo = makeTaperedTube([
            [L.colX + 0.04 * S, 0.44 * S, 0],
            [pipeX, 0.48 * S, 0],
            [pipeX, 1.32 * S, 0],
            [pipeX, L.cylBaseY + 0.36 * S, 0],
            [L.rCyl - 0.04 * S, L.cylBaseY + 0.36 * S, 0]
        ], [0.062 * S, 0.056 * S, 0.056 * S, 0.056 * S, 0.068 * S], lodSeg(20, 12), lodSeg(10, 8));
        animGroup.add(markNamedPart(makeMesh('piston_steam_manifold', manifoldPipeGeo, matBrass)));
        manifoldPipeGeo.dispose();

        // Circular Brass Pressure Gauge Pod facing +Z
        const gaugeY = 1.18 * S;
        const gaugeCaseGeo = makeLatheProfile([
            [0, -0.045 * S], [L.rGauge, -0.045 * S], [L.rGauge, 0.038 * S],
            [L.rGauge * 0.88, 0.052 * S], [0, 0.052 * S]
        ], lodSeg(18, 12));
        gaugeCaseGeo.rotateX(Math.PI * 0.5);
        const gaugePod = markNamedPart(makeMesh('piston_pressure_gauge_pod', gaugeCaseGeo, matBrass));
        gaugePod.position.set(pipeX, gaugeY, 0.08 * S);
        animGroup.add(gaugePod);
        gaugeCaseGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_piston_gauge_dial', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
            ctx2d.fillStyle = '#F6EDD9';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = '#3A414A';
            ctx2d.lineWidth = 10;
            ctx2d.stroke();
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath(); ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.15, Math.PI * 0.25); ctx2d.stroke();
            ctx2d.strokeStyle = '#252930';
            ctx2d.lineWidth = 6;
            for (let t = 0; t <= 8; t++) {
                const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(a) * rad * 0.64, cy + Math.sin(a) * rad * 0.64);
                ctx2d.lineTo(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = '#252930';
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', cx, cy + rad * 0.52, w * 0.45);
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 9;
            ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + rad * 0.62, cy - rad * 0.34); ctx2d.stroke();
            ctx2d.fillStyle = '#3A414A';
            ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.12,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.95
        });

        const dialDiam = L.rGauge * 1.62;
        mountSurfaceDecal('piston_pressure_dial', gaugePod, matGaugeDial, [dialDiam, dialDiam], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Rotary Hand Valve Wheel on +X Manifold
        const valveStem = makeMesh('piston_valve_stem', new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.14 * S, 8), matSteel);
        valveStem.rotation.z = Math.PI * 0.5;
        valveStem.position.set(pipeX + 0.06 * S, 0.86 * S, 0);
        animGroup.add(valveStem);

        const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [pipeX + 0.12 * S, 0.86 * S, 0], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-360, 360] }
        }));
        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, lodSeg(16, 12));
        valveRimGeo.rotateY(Math.PI * 0.5);
        valvePivot.add(makeMesh('piston_valve_rim', valveRimGeo, matBrassSpin));
        valveRimGeo.dispose();

        const valveSpokeGeo = makeRoundedBox(0.022 * S, L.rValve * 1.92, 0.024 * S, 0.005 * S, 1, L.smoothness);
        const vSp1 = makeMesh('piston_valve_spoke_1', valveSpokeGeo, matIron);
        const vSp2 = makeMesh('piston_valve_spoke_2', valveSpokeGeo, matIron);
        vSp2.rotation.x = Math.PI * 0.5;
        valvePivot.add(vSp1, vSp2);
        valveSpokeGeo.dispose();
    }

    // 11. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.colX - L.colW * 0.5 - 0.14 * S, 0.44 * S, -0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.colX + L.colW * 0.5 + 0.14 * S, 0.44 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('anvil_impact', animGroup, [0, L.anvilTopY + 0.005 * S, 0], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider([basePlinth, anvilBody], { name: 'col_piston_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([crownBridge, steamCyl], { name: 'col_piston_upper', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([hammerHead, hammerDie], { name: 'col_piston_ram', type: 'box', parentNode: pistonPivot, layer: 'mechanism' });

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