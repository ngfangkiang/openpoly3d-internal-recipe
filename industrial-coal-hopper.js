// Asset: industrial_coal_hopper | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'industrial_coal_hopper',
    name: 'Industrial Coal Hopper',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'bulk_storage'],
    sceneTags: ['coal', 'hopper', 'factory', 'mining', 'machinery', 'industrial', 'chute'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'foundry_iron', options: ['foundry_iron', 'hazard_ochre', 'mining_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasCatwalk: { type: 'boolean', group: 'structure', default: true },
        hasCoalLoad: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Foundry Iron Loaded',
            values: { colorway: 'foundry_iron', accentColor: '', teethCount: 12, hasCatwalk: true, hasCoalLoad: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Quarry Hopper',
            values: { colorway: 'mining_slate', accentColor: '', teethCount: 8, hasCatwalk: false, hasCoalLoad: true, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Ochre Terminal',
            values: { colorway: 'hazard_ochre', accentColor: '', teethCount: 16, hasCatwalk: true, hasCoalLoad: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Empty',
            values: { colorway: 'foundry_iron', accentColor: '#FF9E2C', teethCount: 12, hasCatwalk: true, hasCoalLoad: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Frame Unit',
            values: { colorway: 'hazard_ochre', accentColor: '#00E5FF', teethCount: 14, hasCatwalk: false, hasCoalLoad: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['conveyor_belt_drive', 'mine_ore_cart', 'industrial_silo_tank', 'steam_boiler_furnace'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['foundry_iron', 'hazard_ochre', 'mining_slate'], 'foundry_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const hasCatwalk = options.hasCatwalk !== undefined ? Boolean(options.hasCatwalk) : true;
    const hasCoalLoad = options.hasCoalLoad !== undefined ? Boolean(options.hasCoalLoad) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasCatwalk, hasCoalLoad, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        foundry_iron: { body: '#464F5B', frame: '#2E343E', gear: '#D4A24C', accent: '#E59A2E', base: '#626A75', coal: '#1F2329', glow: '#FF9E2C' },
        hazard_ochre: { body: '#C98A2B', frame: '#323842', gear: '#B8C4D0', accent: '#D4A24C', base: '#5A616C', coal: '#1C2026', glow: '#00E5FF' },
        mining_slate: { body: '#52606D', frame: '#2B323A', gear: '#C79B4B', accent: '#B8C4D0', base: '#69717C', coal: '#22262C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.foundry_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.92 * S,
        baseH: 0.14 * S,
        baseD: 1.72 * S,
        curbW: 0.34 * S,
        curbH: 0.08 * S,
        curbTopY: 0.205 * S,
        legX: 0.74 * S,
        legZ: 0.64 * S,
        midBeamY: 0.90 * S,
        collarY: 1.62 * S,
        rimY: 2.18 * S,
        binTopW: 1.64 * S,
        binTopD: 1.48 * S,
        wallThick: 0.09 * S,
        throatTopY: 0.78 * S,
        throatH: 0.34 * S,
        axleY: 0.56 * S,
        rGear: 0.25 * S,
        rRotor: 0.14 * S,
        rBeacon: 0.062 * S,
        catwalkW: 0.54 * S,
        teethCount,
        hasCatwalk,
        hasCoalLoad
    });

    const matBody = makeMat('mat_hopper_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_hopper_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matGear = makeMat('mat_hopper_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_hopper_rotor', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matAccent = makeMat('mat_hopper_accent', 'metal_hardware', {
        color: pal.accent, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBase = makeMat('mat_hopper_concrete', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matCoal = makeMat('mat_hopper_coal', 'stone_mineral', {
        color: pal.coal, roughness: 0.52, metalness: 0.14, microKind: 'stone'
    });
    const matGlow = makeMat('mat_hopper_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.foundry_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hopper_body) matByName.mat_hopper_body.color.set(p.body);
        if (matByName.mat_hopper_frame) matByName.mat_hopper_frame.color.set(p.frame);
        if (matByName.mat_hopper_gear) matByName.mat_hopper_gear.color.set(p.gear);
        if (matByName.mat_hopper_accent) matByName.mat_hopper_accent.color.set(p.accent);
        if (matByName.mat_hopper_concrete) matByName.mat_hopper_concrete.color.set(p.base);
        if (matByName.mat_hopper_beacon) {
            matByName.mat_hopper_beacon.color.set(g);
            setDayEmissive(matByName.mat_hopper_beacon, g, 0.28);
            setNightEmissive(matByName.mat_hopper_beacon, g, 1.55);
        }
    });

    const makeRoundedRect2D = (hw, hd, cr, seg = 3) => {
        const pts = [];
        const r = Math.min(cr, hw * 0.45, hd * 0.45);
        const corners = [
            [hw - r, hd - r, 0, Math.PI * 0.5],
            [-(hw - r), hd - r, Math.PI * 0.5, Math.PI],
            [-(hw - r), -(hd - r), Math.PI, Math.PI * 1.5],
            [hw - r, -(hd - r), Math.PI * 1.5, Math.PI * 2]
        ];
        for (const [cx, cz, a0, a1] of corners) {
            for (let i = 0; i <= seg; i++) {
                const a = a0 + (a1 - a0) * (i / seg);
                pts.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]);
            }
        }
        return pts;
    };

    // 1. Concrete Foundation Plinth, Curbs & Haulage Guide Rails
    const baseSlab = markNamedPart(makeMesh(
        'hopper_concrete_plinth',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.025 * S, 2, 2.5),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const curbGeo = makeRoundedBox(L.curbW, L.curbH, L.baseD - 0.12 * S, 0.018 * S, 2, 2.5);
    const railGeo = makeRoundedBox(0.046 * S, 0.042 * S, L.baseD - 0.16 * S, 0.008 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`hopper_foundation_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matBase);
        curb.position.set(sgn * L.legX, L.baseH + L.curbH * 0.5 - 0.015 * S, 0);
        animGroup.add(curb);

        const rail = makeMesh(`hopper_haulage_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matFrame);
        rail.position.set(sgn * 0.34 * S, L.baseH + 0.013 * S, 0);
        animGroup.add(rail);
    }
    curbGeo.dispose();
    railGeo.dispose();

    // 2. Four Heavy Support Legs, Anchor Footplates, Tie-Beams & Cross-Braces
    const legH = L.collarY - L.curbTopY + 0.06 * S;
    const legMidY = (L.curbTopY + L.collarY) * 0.5;
    const footGeo = makeRoundedBox(0.26 * S, 0.042 * S, 0.26 * S, 0.01 * S, 1, 2.6);
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, legH, 0.14 * S, 0.018 * S, 2, 2.6));
    const boltGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.007 * S, 1, 2.6);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`hopper_footplate_${tag}`, footGeo, matFrame);
            foot.position.set(sx * L.legX, L.curbTopY + 0.011 * S, sz * L.legZ);
            animGroup.add(foot);

            const leg = markNamedPart(makeMesh(`hopper_support_leg_${tag}`, legGeo, matFrame));
            leg.position.set(sx * L.legX, legMidY, sz * L.legZ);
            animGroup.add(leg);

            for (const bx of [-1, 1]) {
                const bolt = makeMesh(`hopper_anchor_bolt_${tag}_${bx > 0 ? 'a' : 'b'}`, boltGeo, matAccent);
                bolt.position.set(sx * L.legX + bx * 0.095 * S, L.curbTopY + 0.034 * S, sz * L.legZ + sz * 0.095 * S);
                animGroup.add(bolt);
            }
        }
    }
    footGeo.dispose();
    legGeo.dispose();
    boltGeo.dispose();

    const sideBeamGeo = makeRoundedBox(0.10 * S, 0.11 * S, L.legZ * 2 - 0.10 * S, 0.014 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        const sideBeam = makeMesh(`hopper_side_tie_${sx > 0 ? 'l' : 'r'}`, sideBeamGeo, matFrame);
        sideBeam.position.set(sx * L.legX, L.midBeamY, 0);
        animGroup.add(sideBeam);

        const xOff = sx * L.legX;
        makeStrutBetween(
            `hopper_side_brace_${sx > 0 ? 'l' : 'r'}_1`,
            [xOff + sx * 0.012 * S, L.curbTopY + 0.08 * S, -L.legZ + 0.04 * S],
            [xOff + sx * 0.012 * S, L.collarY - 0.08 * S, L.legZ - 0.04 * S],
            0.026 * S, matFrame, { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            `hopper_side_brace_${sx > 0 ? 'l' : 'r'}_2`,
            [xOff - sx * 0.012 * S, L.curbTopY + 0.08 * S, L.legZ - 0.04 * S],
            [xOff - sx * 0.012 * S, L.collarY - 0.08 * S, -L.legZ + 0.04 * S],
            0.026 * S, matFrame, { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
    }
    sideBeamGeo.dispose();

    const rearBeam = makeMesh('hopper_rear_tie', makeRoundedBox(L.legX * 2 - 0.10 * S, 0.11 * S, 0.10 * S, 0.014 * S, 1, 2.6), matFrame);
    rearBeam.position.set(0, L.midBeamY, -L.legZ);
    animGroup.add(rearBeam);
    makeStrutBetween(
        'hopper_rear_brace_1',
        [-L.legX + 0.04 * S, L.curbTopY + 0.08 * S, -L.legZ - 0.012 * S],
        [L.legX - 0.04 * S, L.collarY - 0.08 * S, -L.legZ - 0.012 * S],
        0.026 * S, matFrame, { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'hopper_rear_brace_2',
        [L.legX - 0.04 * S, L.curbTopY + 0.08 * S, -L.legZ + 0.012 * S],
        [-L.legX + 0.04 * S, L.collarY - 0.08 * S, -L.legZ + 0.012 * S],
        0.026 * S, matFrame, { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
    );

    // 3. Support Collar Ring, Tapered Funnel Bin & Open-Top Upper Walls
    const collarFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binTopW + 0.14 * S, 0.16 * S, 0.14 * S, 0.018 * S, 2, 2.6));
    for (const sz of [-1, 1]) {
        const cFB = makeMesh(`hopper_collar_beam_${sz > 0 ? 'f' : 'b'}`, collarFBGeo, matFrame);
        cFB.position.set(0, L.collarY, sz * (L.binTopD * 0.5 + 0.01 * S));
        animGroup.add(cFB);
    }
    collarFBGeo.dispose();

    const collarLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.144 * S, L.binTopD - 0.12 * S, 0.016 * S, 2, 2.6));
    for (const sx of [-1, 1]) {
        const cLR = makeMesh(`hopper_collar_beam_${sx > 0 ? 'l' : 'r'}`, collarLRGeo, matFrame);
        cLR.position.set(sx * (L.binTopW * 0.5 + 0.01 * S), L.collarY, 0);
        animGroup.add(cLR);
    }
    collarLRGeo.dispose();

    const funnelGeo = bakeConvexEdgeHighlight(makeLoftSurface(
        [[0, L.throatTopY, 0], [0, 1.24 * S, 0], [0, L.collarY + 0.02 * S, 0]],
        [
            { t: 0.0, profile: makeRoundedRect2D(0.35 * S, 0.33 * S, 0.045 * S, 2) },
            { t: 0.55, profile: makeRoundedRect2D(0.62 * S, 0.56 * S, 0.065 * S, 2) },
            { t: 1.0, profile: makeRoundedRect2D(L.binTopW * 0.495, L.binTopD * 0.495, 0.075 * S, 2) }
        ],
        { tubularSeg: 10, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    ));
    const funnelMesh = markNamedPart(makeMesh('hopper_funnel_body', funnelGeo, matBody));
    animGroup.add(funnelMesh);

    const upperH = L.rimY - L.collarY + 0.04 * S;
    const upperMidY = (L.collarY + L.rimY) * 0.5;
    const wallFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binTopW, upperH, L.wallThick, 0.016 * S, 2, 2.55));
    const frontWall = markNamedPart(makeMesh('hopper_wall_front', wallFBGeo, matBody));
    frontWall.position.set(0, upperMidY, L.binTopD * 0.5 - L.wallThick * 0.5);
    const rearWall = markNamedPart(makeMesh('hopper_wall_rear', wallFBGeo, matBody));
    rearWall.position.set(0, upperMidY, -(L.binTopD * 0.5 - L.wallThick * 0.5));
    animGroup.add(frontWall, rearWall);
    wallFBGeo.dispose();

    const wallLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, upperH - 0.014 * S, L.binTopD - L.wallThick * 2, 0.014 * S, 2, 2.55));
    for (const sx of [-1, 1]) {
        const sideWall = makeMesh(`hopper_wall_${sx > 0 ? 'l' : 'r'}`, wallLRGeo, matBody);
        sideWall.position.set(sx * (L.binTopW * 0.5 - L.wallThick * 0.5), upperMidY, 0);
        animGroup.add(sideWall);
    }
    wallLRGeo.dispose();

    const innerFloor = makeMesh(
        'hopper_interior_floor',
        makeRoundedBox(L.binTopW - L.wallThick * 2 - 0.012 * S, 0.06 * S, L.binTopD - L.wallThick * 2 - 0.012 * S, 0.012 * S, 1, 2.5),
        matFrame
    );
    innerFloor.position.set(0, L.collarY + 0.05 * S, 0);
    animGroup.add(innerFloor);

    const rimFBGeo = makeRoundedBox(L.binTopW + 0.10 * S, 0.075 * S, 0.13 * S, 0.016 * S, 2, 2.6);
    for (const sz of [-1, 1]) {
        const rimFB = makeMesh(`hopper_rim_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matFrame);
        rimFB.position.set(0, L.rimY + 0.028 * S, sz * (L.binTopD * 0.5 - 0.015 * S));
        animGroup.add(rimFB);
    }
    rimFBGeo.dispose();

    const rimLRGeo = makeRoundedBox(0.13 * S, 0.062 * S, L.binTopD - 0.15 * S, 0.014 * S, 2, 2.6);
    for (const sx of [-1, 1]) {
        const rimLR = makeMesh(`hopper_rim_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matFrame);
        rimLR.position.set(sx * (L.binTopW * 0.5 - 0.015 * S), L.rimY + 0.028 * S, 0);
        animGroup.add(rimLR);
    }
    rimLRGeo.dispose();

    // Exterior vertical & sloped stiffener ribs (leaving front/rear center clear for decals)
    const ribVertGeo = makeRoundedBox(0.055 * S, upperH - 0.06 * S, 0.055 * S, 0.01 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const xRib = sx * 0.56 * S;
            const ribV = makeMesh(`hopper_rib_fb_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, ribVertGeo, matFrame);
            ribV.position.set(xRib, upperMidY, sz * (L.binTopD * 0.5 + 0.014 * S));
            animGroup.add(ribV);

            makeStrutBetween(
                `hopper_funnel_rib_fb_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`,
                [xRib, L.collarY - 0.02 * S, sz * (L.binTopD * 0.49)],
                [sx * 0.24 * S, L.throatTopY + 0.02 * S, sz * 0.32 * S],
                0.024 * S, matFrame, { embed: 0.025 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const zRib = sz * 0.44 * S;
            const ribS = makeMesh(`hopper_rib_lr_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribVertGeo, matFrame);
            ribS.position.set(sx * (L.binTopW * 0.5 + 0.014 * S), upperMidY, zRib);
            animGroup.add(ribS);

            makeStrutBetween(
                `hopper_funnel_rib_lr_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.binTopW * 0.49), L.collarY - 0.02 * S, zRib],
                [sx * 0.34 * S, L.throatTopY + 0.02 * S, sz * 0.20 * S],
                0.024 * S, matFrame, { embed: 0.025 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }
    ribVertGeo.dispose();

    // 4. Discharge Throat, Rotary Feeder Drum (rotor_pivot) & Hinged Chute Gate (gate_pivot)
    const throat = markNamedPart(makeMesh(
        'hopper_discharge_throat',
        bakeConvexEdgeHighlight(makeRoundedBox(0.72 * S, L.throatH, 0.68 * S, 0.025 * S, 2, 2.55)),
        matFrame
    ));
    throat.position.set(0, L.throatTopY - L.throatH * 0.5 + 0.02 * S, 0);
    animGroup.add(throat);

    const chuteSpout = markNamedPart(makeMesh(
        'hopper_discharge_chute',
        bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.20 * S, 0.62 * S, 0.018 * S, 2, 2.5)),
        matBody
    ));
    chuteSpout.position.set(0, 0.38 * S, 0.06 * S);
    chuteSpout.rotation.x = 0.24;
    animGroup.add(chuteSpout);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorDrumGeo = makeLatheProfile([
        [0, -0.44 * S], [L.rRotor * 0.65, -0.44 * S], [L.rRotor * 0.65, -0.34 * S],
        [L.rRotor, -0.34 * S], [L.rRotor, 0.34 * S],
        [L.rRotor * 0.65, 0.34 * S], [L.rRotor * 0.65, 0.44 * S], [0, 0.44 * S]
    ], 14);
    rotorDrumGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('hopper_feeder_drum', rotorDrumGeo, matRotor)));
    rotorDrumGeo.dispose();

    const vaneGeo = makeRoundedBox(0.62 * S, 0.024 * S, 0.08 * S, 0.006 * S, 1, 2.6);
    for (let v = 0; v < 6; v++) {
        const ang = (v / 6) * Math.PI * 2;
        const vane = makeMesh(`hopper_feeder_vane_${v + 1}`, vaneGeo, matRotor);
        vane.position.set(0, Math.sin(ang) * (L.rRotor + 0.022 * S), Math.cos(ang) * (L.rRotor + 0.022 * S));
        vane.rotation.x = -ang;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    const gatePivot = markNamedPart(mountPivotAtLocal('gate_pivot', animGroup, [0, 0.44 * S, 0.34 * S], {
        role: 'chute_gate', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
    }));
    const gateOffset = makeOffsetGroup(gatePivot, 'gate_offset', { rot: [-0.22, 0, 0], pos: [0, 0, 0] });
    const gatePlate = markNamedPart(makeMesh(
        'hopper_chute_gate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.22 * S, 0.045 * S, 0.01 * S, 2, 2.55)),
        matAccent
    ));
    gatePlate.position.set(0, -0.10 * S, 0.02 * S);
    const gateHandle = makeMesh('hopper_gate_lever', makeRoundedBox(0.036 * S, 0.036 * S, 0.22 * S, 0.008 * S, 1, 2.6), matFrame);
    gateHandle.position.set(0.28 * S, -0.02 * S, 0.09 * S);
    gateOffset.add(gatePlate, gateHandle);

    // 5. Asymmetric +X Side Drive Gearbox, Electric Motor & Exposed Cog (gear_pivot)
    const driveShelf = makeMesh('hopper_drive_shelf', makeRoundedBox(0.54 * S, 0.06 * S, 0.78 * S, 0.012 * S, 1, 2.6), matFrame);
    driveShelf.position.set(0.62 * S, L.axleY - 0.19 * S, -0.12 * S);
    animGroup.add(driveShelf);
    makeStrutBetween('hopper_drive_strut_f', [0.74 * S, L.curbTopY + 0.06 * S, 0.20 * S], [0.78 * S, L.axleY - 0.18 * S, 0.18 * S], 0.028 * S, matFrame, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('hopper_drive_strut_b', [0.74 * S, L.curbTopY + 0.06 * S, -0.44 * S], [0.78 * S, L.axleY - 0.18 * S, -0.42 * S], 0.028 * S, matFrame, { embed: 0.025 * S, radialSeg: 8, parent: animGroup });

    const gearbox = markNamedPart(makeMesh(
        'hopper_drive_gearbox',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.34 * S, 0.34 * S, 0.028 * S, 2, 2.55)),
        matFrame
    ));
    gearbox.position.set(0.56 * S, L.axleY, 0);
    animGroup.add(gearbox);

    const motorGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.155 * S, 0.04 * S], [0.155 * S, 0.34 * S],
        [0.125 * S, 0.38 * S], [0.06 * S, 0.40 * S], [0, 0.40 * S]
    ], 14);
    motorGeo.rotateX(-Math.PI * 0.5);
    const motorMesh = markNamedPart(makeMesh('hopper_drive_motor', motorGeo, matBody));
    motorMesh.position.set(0.60 * S, L.axleY, -0.15 * S);
    animGroup.add(motorMesh);
    motorGeo.dispose();

    const mFinGeo = makeRoundedBox(0.34 * S, 0.022 * S, 0.26 * S, 0.005 * S, 1, 2.6);
    for (let i = -1; i <= 1; i++) {
        const fin = makeMesh(`hopper_motor_fin_${i + 2}`, mFinGeo, matFrame);
        fin.position.set(0.60 * S, L.axleY + i * 0.065 * S, -0.34 * S);
        animGroup.add(fin);
    }
    mFinGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.56 * S, L.axleY, 0.24 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(L.teethCount, L.rGear, L.rGear * 0.78, 0.46), 0.08 * S, 0.011 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('hopper_drive_cog', cogGeo, matGear)));
    cogGeo.dispose();
    const cogHubGeo = makeLatheProfile([[0, -0.065 * S], [0.085 * S, -0.065 * S], [0.085 * S, 0.065 * S], [0, 0.065 * S]], 12);
    cogHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('hopper_drive_hub', cogHubGeo, matFrame));
    cogHubGeo.dispose();

    // 6. Control Cabinet, Circular Load Gauge, Stencil Nameplates, Beacon & Pipe Ports
    const ctrlBox = markNamedPart(makeMesh(
        'hopper_control_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.34 * S, 0.18 * S, 0.022 * S, 2, 2.55)),
        matFrame
    ));
    ctrlBox.position.set(L.legX, 1.24 * S, L.legZ + 0.12 * S);
    animGroup.add(ctrlBox);

    const matGauge = makeCanvasDecal('mat_hopper_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, -Math.PI * 0.85, Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E5ECF4';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TONS', w * 0.5, h * 0.78, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20
    });
    mountSurfaceDecal('hopper_load_gauge', ctrlBox, matGauge, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.045 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });
    const gaugeRimGeo = new THREE.TorusGeometry(0.084 * S, 0.012 * S, 8, 16);
    const gaugeRim = makeMesh('hopper_gauge_bezel', gaugeRimGeo, matAccent);
    gaugeRim.position.set(L.legX, 1.285 * S, L.legZ + 0.214 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const ctrlLed = makeMesh('hopper_ctrl_status_led', new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
    ctrlLed.position.set(L.legX - 0.07 * S, 1.13 * S, L.legZ + 0.212 * S);
    animGroup.add(ctrlLed);

    const plateGeo = makeRoundedBox(0.76 * S, 0.24 * S, 0.032 * S, 0.008 * S, 1, 2.6);
    const frontPlate = makeMesh('hopper_nameplate_front', plateGeo, matFrame);
    frontPlate.position.set(0, upperMidY, L.binTopD * 0.5 + 0.014 * S);
    const rearPlate = makeMesh('hopper_nameplate_rear', plateGeo, matFrame);
    rearPlate.position.set(0, upperMidY, -(L.binTopD * 0.5 + 0.014 * S));
    animGroup.add(frontPlate, rearPlate);
    plateGeo.dispose();

    const matFrontStencil = makeCanvasDecal('mat_hopper_stencil_f', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A024';
        for (let i = -2; i < 16; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 42, 0);
            ctx2d.lineTo(i * 42 + 20, 0);
            ctx2d.lineTo(i * 42 + 4, 28);
            ctx2d.lineTo(i * 42 - 16, 28);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i * 42, h - 28);
            ctx2d.lineTo(i * 42 + 20, h - 28);
            ctx2d.lineTo(i * 42 + 4, h);
            ctx2d.lineTo(i * 42 - 16, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('COAL HOPPER 04', w * 0.5, h * 0.52, w * 0.88);
    }, { width: 512, height: 160, roughness: 0.48, metalness: 0.15 });
    mountSurfaceDecal('hopper_stencil_front', frontPlate, matFrontStencil, [0.70 * S, 0.21 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matRearStencil = makeCanvasDecal('mat_hopper_stencil_b', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E5A024';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E5A024';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION: BULK FEED', w * 0.5, h * 0.52, w * 0.86);
    }, { width: 512, height: 160, roughness: 0.48, metalness: 0.15 });
    mountSurfaceDecal('hopper_stencil_rear', rearPlate, matRearStencil, [0.70 * S, 0.21 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Top Hazard Beacon Mast (+X, +Z corner)
    const beaconMast = makeMesh('hopper_beacon_mast', makeRoundedBox(0.055 * S, 0.24 * S, 0.055 * S, 0.01 * S, 1, 2.6), matFrame);
    beaconMast.position.set(L.binTopW * 0.47, L.rimY + 0.16 * S, L.binTopD * 0.46);
    const beaconCollar = makeMesh('hopper_beacon_collar', makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.036 * S], [0.056 * S, 0.055 * S], [0, 0.055 * S]], 10), matAccent);
    beaconCollar.position.set(L.binTopW * 0.47, L.rimY + 0.27 * S, L.binTopD * 0.46);
    const beaconDome = markNamedPart(makeMesh('hopper_status_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beaconDome.position.set(L.binTopW * 0.47, L.rimY + 0.345 * S, L.binTopD * 0.46);
    animGroup.add(beaconMast, beaconCollar, beaconDome);

    // Rear Dust-Extraction / Intake Pipe Flanges (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0.085 * S, 0], [0.155 * S, 0], [0.155 * S, 0.04 * S],
        [0.125 * S, 0.04 * S], [0.125 * S, 0.16 * S], [0.085 * S, 0.16 * S]
    ], 14);
    flangeGeo.rotateX(-Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`hopper_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.position.set(sx * 0.52 * S, L.collarY + 0.10 * S, -(L.binTopD * 0.5 + 0.02 * S));
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 7. Structure Knob 1: Asymmetric -X Maintenance Catwalk, Railings & Access Ladder
    if (L.hasCatwalk) {
        const cwX = -(L.binTopW * 0.5 + L.catwalkW * 0.5 - 0.02 * S);
        const cwY = L.collarY + 0.03 * S;
        const cwD = L.binTopD + 0.06 * S;
        const deck = markNamedPart(makeMesh(
            'hopper_catwalk_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(L.catwalkW, 0.06 * S, cwD, 0.012 * S, 1, 2.6)),
            matFrame
        ));
        deck.position.set(cwX, cwY, 0);
        animGroup.add(deck);

        for (const zBr of [-0.58 * S, 0, 0.58 * S]) {
            makeStrutBetween(
                `hopper_catwalk_brace_${zBr > 0 ? 'f' : (zBr < 0 ? 'b' : 'm')}`,
                [-L.legX, L.midBeamY + 0.14 * S, zBr],
                [cwX - L.catwalkW * 0.36, cwY - 0.02 * S, zBr],
                0.024 * S, matFrame, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
        }

        const railH = 0.66 * S;
        const outerX = cwX - L.catwalkW * 0.44;
        const postGeo = makeRoundedBox(0.036 * S, railH, 0.036 * S, 0.008 * S, 1, 2.6);
        const postZs = [-cwD * 0.46, -cwD * 0.14, cwD * 0.18, cwD * 0.46];
        for (let i = 0; i < postZs.length; i++) {
            const p = makeMesh(`hopper_rail_post_${i + 1}`, postGeo, matAccent);
            p.position.set(outerX, cwY + railH * 0.5, postZs[i]);
            animGroup.add(p);
        }
        postGeo.dispose();

        const longRailGeo = makeRoundedBox(0.032 * S, 0.032 * S, cwD * 0.94, 0.008 * S, 1, 2.6);
        const topRail = makeMesh('hopper_rail_top', longRailGeo, matAccent);
        topRail.position.set(outerX, cwY + railH - 0.01 * S, 0);
        const midRail = makeMesh('hopper_rail_mid', longRailGeo, matAccent);
        midRail.position.set(outerX, cwY + railH * 0.52, 0);
        animGroup.add(topRail, midRail);
        longRailGeo.dispose();

        const endRailGeo = makeRoundedBox(L.catwalkW * 0.88, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.6);
        const rearEndRail = makeMesh('hopper_rail_rear_end', endRailGeo, matAccent);
        rearEndRail.position.set(cwX + 0.02 * S, cwY + railH - 0.01 * S, -cwD * 0.46);
        animGroup.add(rearEndRail);
        endRailGeo.dispose();

        // Vertical steel access ladder at front of catwalk
        const ladZ = cwD * 0.48 + 0.03 * S;
        const ladH = cwY + 0.32 * S - L.curbTopY;
        const ladMidY = (L.curbTopY + cwY + 0.32 * S) * 0.5;
        const ladRailGeo = makeRoundedBox(0.032 * S, ladH, 0.032 * S, 0.007 * S, 1, 2.6);
        for (const lx of [-0.15 * S, 0.15 * S]) {
            const lr = makeMesh(`hopper_ladder_rail_${lx > 0 ? 'l' : 'r'}`, ladRailGeo, matFrame);
            lr.position.set(cwX + lx, ladMidY, ladZ);
            animGroup.add(lr);
        }
        ladRailGeo.dispose();

        const rungGeo = makeRoundedBox(0.32 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.6);
        for (let r = 0; r < 7; r++) {
            const rung = makeMesh(`hopper_ladder_rung_${r + 1}`, rungGeo, matAccent);
            rung.position.set(cwX, L.curbTopY + 0.18 * S + r * 0.22 * S, ladZ);
            animGroup.add(rung);
        }
        rungGeo.dispose();
    }

    // 8. Structure Knob 2: Sculpted Anthracite Coal Heap & Faceted Chunks
    if (L.hasCoalLoad) {
        const moundGeo = makeSmoothBlob(0.72 * S, {
            wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.6,
            scaleX: 1.04, scaleY: 0.46, scaleZ: 0.94, seed: 404
        });
        const coalMound = markNamedPart(makeMesh('hopper_coal_mound', moundGeo, matCoal));
        coalMound.position.set(0, L.rimY - 0.02 * S, 0);
        animGroup.add(coalMound);

        const chunkPositions = [
            [-0.36, 0.14, 0.22, 0.15], [0.34, 0.15, 0.18, 0.16], [0.02, 0.27, 0.04, 0.17],
            [-0.18, 0.21, -0.24, 0.14], [0.28, 0.18, -0.26, 0.15], [-0.46, 0.09, -0.10, 0.13],
            [0.44, 0.10, -0.04, 0.13], [-0.08, 0.16, 0.36, 0.14], [0.16, 0.22, 0.20, 0.13]
        ];
        for (let i = 0; i < chunkPositions.length; i++) {
            const [cx, cy, cz, cr] = chunkPositions[i];
            const rawBlob = makeSmoothBlob(cr * S, {
                wSeg: 6, hSeg: 5, amp: 0.18, freq: 3.1,
                scaleX: 1.15, scaleY: 0.78, scaleZ: 0.95, seed: 700 + i * 19
            });
            const facetedChunk = makeFaceted(rawBlob);
            const chunk = makeMesh(`hopper_coal_chunk_${i + 1}`, facetedChunk, matCoal);
            chunk.position.set(cx * S, L.rimY + cy * S, cz * S);
            chunk.rotation.set((rand() - 0.5) * 0.6, rand() * Math.PI * 2, (rand() - 0.5) * 0.6);
            animGroup.add(chunk);
        }
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.52 * S, L.collarY + 0.10 * S, -(L.binTopD * 0.5 + 0.18 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.52 * S, L.collarY + 0.10 * S, -(L.binTopD * 0.5 + 0.18 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_coal_hopper_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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