// Asset: ore_storage_tank | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Align: bottom-only
// Industrial ore storage silo with conical hopper, sight glass, top agitator rotor, side drive cog, ladder & flanged pipe ports.

export const meta = {
    id: 'ore_storage_tank',
    name: 'Ore Storage Tank',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.15,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['ore', 'storage', 'tank', 'silo', 'mining', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'mining_ochre',
            options: ['mining_ochre', 'foundry_steel', 'hazard_rust', 'cobalt_refinery']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        tankHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasAccessLadder: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mining Ochre Silo',
            values: {
                colorway: 'mining_ochre',
                accentColor: '',
                tankHeightRatio: 1.0,
                hasAccessLadder: true,
                hasValveWheel: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Foundry Tank',
            values: {
                colorway: 'foundry_steel',
                accentColor: '',
                tankHeightRatio: 0.85,
                hasAccessLadder: false,
                hasValveWheel: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Tall Cobalt Refinery',
            values: {
                colorway: 'cobalt_refinery',
                accentColor: '',
                tankHeightRatio: 1.2,
                hasAccessLadder: true,
                hasValveWheel: true,
                nightMode: false,
                scale: 1.18
            }
        },
        night_or_state: {
            label: 'Night Active Refinery',
            values: {
                colorway: 'mining_ochre',
                accentColor: '#00E5FF',
                tankHeightRatio: 1.05,
                hasAccessLadder: true,
                hasValveWheel: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Weathered Rust Hopper',
            values: {
                colorway: 'hazard_rust',
                accentColor: '#FF9E2C',
                tankHeightRatio: 0.92,
                hasAccessLadder: false,
                hasValveWheel: true,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: ['ore_crusher_mill', 'conveyor_loader_belt', 'smelter_furnace_vat', 'mine_cart_hopper'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeCogPoints, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mining_ochre', 'foundry_steel', 'hazard_rust', 'cobalt_refinery'], 'mining_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tankHeightRatio = clamp(options.tankHeightRatio, 0.85, 1.2, 1.0);
    const hasAccessLadder = options.hasAccessLadder !== undefined ? Boolean(options.hasAccessLadder) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        tankHeightRatio,
        hasAccessLadder,
        hasValveWheel,
        nightMode,
        scale: S
    });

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
        mining_ochre: {
            tank: '#C8842E',
            frame: '#3A414A',
            brass: '#D4A24C',
            plinth: '#525964',
            ore: '#4A433E',
            oreGlint: '#FF9E2C',
            glow: '#FF9E2C',
            valve: '#C93B4B'
        },
        foundry_steel: {
            tank: '#7A8696',
            frame: '#323842',
            brass: '#B8C4D0',
            plinth: '#484F5A',
            ore: '#3D3B42',
            oreGlint: '#00E5FF',
            glow: '#00E5FF',
            valve: '#D4A24C'
        },
        hazard_rust: {
            tank: '#9E4B32',
            frame: '#383330',
            brass: '#C99644',
            plinth: '#4E4B48',
            ore: '#443832',
            oreGlint: '#FF9E2C',
            glow: '#FF6B2C',
            valve: '#D4A24C'
        },
        cobalt_refinery: {
            tank: '#2F6FD6',
            frame: '#2E3542',
            brass: '#D4A24C',
            plinth: '#4C5462',
            ore: '#3A3E4A',
            oreGlint: '#00E5FF',
            glow: '#00E5FF',
            valve: '#C93B4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mining_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bellyH = 1.08 * tankHeightRatio * S;
    const plinthH = 0.16 * S;
    const hopperBotY = plinthH + 0.30 * S;
    const bellyBotY = hopperBotY + 0.34 * S;
    const bellyTopY = bellyBotY + bellyH;
    const domeTopY = bellyTopY + 0.24 * S;

    const L = strictLayout({
        S,
        tankHeightRatio,
        plinthW: 1.56 * S,
        plinthH,
        plinthD: 1.56 * S,
        rTank: 0.56 * S,
        rHopperBot: 0.17 * S,
        rCatwalk: 0.65 * S,
        rRotor: 0.28 * S,
        rGear: 0.16 * S,
        rValve: 0.14 * S,
        rGauge: 0.11 * S,
        rPipe: 0.125 * S,
        hopperBotY,
        bellyBotY,
        bellyH,
        bellyTopY,
        domeTopY,
        portY: bellyBotY + bellyH * 0.42,
        rotorY: domeTopY + 0.16 * S,
        driveGearY: bellyTopY - 0.18 * S,
        valveY: hopperBotY + 0.14 * S,
        sightCenterY: bellyBotY + bellyH * 0.48,
        legFootR: 0.64 * S,
        legTopR: 0.52 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matPlinth = makeMat('mat_tank_plinth', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'stone'
    });
    const matTank = makeMat('mat_tank_body', 'primary_surface', {
        color: pal.tank,
        roughness: 0.44,
        metalness: 0.34,
        hdrMetalness: 0.62,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_tank_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.40,
        metalness: 0.50,
        hdrMetalness: 0.82,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_tank_rotor', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matRotorHub = makeMat('mat_tank_rotor_hub', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.38,
        metalness: 0.52,
        hdrMetalness: 0.84,
        aoAxis: 'radial_y'
    });
    const matGear = makeMat('mat_tank_gear', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matGearHub = makeMat('mat_tank_gear_hub', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.38,
        metalness: 0.52,
        hdrMetalness: 0.84,
        aoAxis: 'radial_z'
    });
    const matValve = makeMat('mat_tank_valve', 'cloth_accent', {
        color: pal.valve,
        roughness: 0.36,
        metalness: 0.26,
        hdrMetalness: 0.52,
        aoAxis: 'radial_z'
    });
    const matOre = makeMat('mat_tank_ore', 'stone_mineral', {
        color: pal.ore,
        roughness: 0.86,
        metalness: 0.08,
        microKind: 'stone'
    });
    const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        depthWrite: false
    });
    const matGlow = makeMat('mat_tank_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_tank_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252A32';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        const stripeW = 28;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + stripeW, 0);
            ctx2d.lineTo(x + stripeW - 22, 30);
            ctx2d.lineTo(x - 22, 30);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(x, h - 30);
            ctx2d.lineTo(x + stripeW, h - 30);
            ctx2d.lineTo(x + stripeW - 22, h);
            ctx2d.lineTo(x - 22, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 38, w - 24, h - 76);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 68px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORE-04', w * 0.5, h * 0.46, w - 56);
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('HIGH DENSITY SILO', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.12 });

    const matGauge = makeCanvasDecal('mat_tank_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D24';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.42;
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.78, Math.PI * 1.65);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5544';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.65, Math.PI * 2.18);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + rad * 0.58, cy - rad * 0.42);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mining_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tank_body) matByName.mat_tank_body.color.set(p.tank);
        if (matByName.mat_tank_frame) matByName.mat_tank_frame.color.set(p.frame);
        if (matByName.mat_tank_rotor_hub) matByName.mat_tank_rotor_hub.color.set(p.frame);
        if (matByName.mat_tank_gear_hub) matByName.mat_tank_gear_hub.color.set(p.frame);
        if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
        if (matByName.mat_tank_rotor) matByName.mat_tank_rotor.color.set(p.brass);
        if (matByName.mat_tank_gear) matByName.mat_tank_gear.color.set(p.brass);
        if (matByName.mat_tank_plinth) matByName.mat_tank_plinth.color.set(p.plinth);
        if (matByName.mat_tank_ore) matByName.mat_tank_ore.color.set(p.ore);
        if (matByName.mat_tank_valve) matByName.mat_tank_valve.color.set(p.valve);
        if (matByName.mat_tank_glow) {
            matByName.mat_tank_glow.color.set(g);
            setDayEmissive(matByName.mat_tank_glow, g, 0.30);
            setNightEmissive(matByName.mat_tank_glow, g, 1.55);
        }
        if (matByName.mat_tank_gauge) {
            setDayEmissive(matByName.mat_tank_gauge, g, 0.22);
            setNightEmissive(matByName.mat_tank_gauge, g, 1.25);
        }
    });

    // 1. Concrete Foundation Plinth & Corner Anchor Pads
    const plinth = markNamedPart(makeMesh(
        'tank_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.035 * S, 2, L.smooth)),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const padGeo = makeRoundedBox(0.24 * S, 0.045 * S, 0.24 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.010 * S, 1, 2.6);
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < 4; i++) {
        const ang = legAngles[i];
        const fx = Math.cos(ang) * L.legFootR;
        const fz = Math.sin(ang) * L.legFootR;
        const tx = Math.cos(ang) * L.legTopR;
        const tz = Math.sin(ang) * L.legTopR;

        const pad = makeMesh(`tank_anchor_pad_${i + 1}`, padGeo, matFrame);
        pad.position.set(fx, L.plinthH + 0.016 * S, fz);
        pad.rotation.y = -ang;
        animGroup.add(pad);

        const bolt = makeMesh(`tank_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(fx * 1.08, L.plinthH + 0.042 * S, fz * 1.08);
        animGroup.add(bolt);

        makeStrutBetween(
            `tank_support_leg_${i + 1}`,
            [fx, L.plinthH + 0.02 * S, fz],
            [tx, L.bellyBotY + 0.14 * S, tz],
            [0.064 * S, 0.056 * S],
            matFrame,
            { embed: 0.025 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
        );

        const nextAng = legAngles[(i + 1) % 4];
        const nx = Math.cos(nextAng) * (L.legFootR * 0.92);
        const nz = Math.sin(nextAng) * (L.legFootR * 0.92);
        const cx = Math.cos(ang) * (L.legFootR * 0.92);
        const cz = Math.sin(ang) * (L.legFootR * 0.92);
        makeStrutBetween(
            `tank_leg_brace_${i + 1}`,
            [cx, L.plinthH + 0.24 * S, cz],
            [nx, L.plinthH + 0.24 * S, nz],
            [0.028 * S, 0.028 * S],
            matFrame,
            { embed: 0.02 * S, radialSeg: lodSeg(6, 6), parent: animGroup }
        );
    }
    padGeo.dispose();
    boltGeo.dispose();

    // 2. Main Sculpted Silo Vessel (Watertight Lathe: Hopper -> Belly -> Dome)
    const vesselPts = [
        [0, L.hopperBotY],
        [L.rHopperBot, L.hopperBotY],
        [L.rHopperBot + 0.04 * S, L.hopperBotY + 0.05 * S],
        [L.rTank * 0.98, L.bellyBotY - 0.04 * S],
        [L.rTank, L.bellyBotY],
        [L.rTank * 1.015, L.bellyBotY + L.bellyH * 0.50],
        [L.rTank, L.bellyTopY],
        [L.rTank * 0.92, L.bellyTopY + 0.09 * S],
        [L.rTank * 0.68, L.bellyTopY + 0.18 * S],
        [L.rTank * 0.34, L.domeTopY - 0.02 * S],
        [0, L.domeTopY]
    ];
    const vesselGeo = bakeConvexEdgeHighlight(makeLatheProfile(vesselPts, lodSeg(24, 16)));
    const vesselMesh = markNamedPart(makeMesh('tank_vessel_body', vesselGeo, matTank));
    animGroup.add(vesselMesh);

    // Circumferential Reinforcement Collar Ribs
    const ribYs = [L.bellyBotY + 0.04 * S, L.bellyBotY + L.bellyH * 0.50, L.bellyTopY - 0.04 * S];
    const ribGeo = makeLatheProfile([
        [L.rTank - 0.015 * S, -0.036 * S],
        [L.rTank + 0.038 * S, -0.028 * S],
        [L.rTank + 0.042 * S, 0],
        [L.rTank + 0.038 * S, 0.028 * S],
        [L.rTank - 0.015 * S, 0.036 * S]
    ], lodSeg(24, 16));
    for (let r = 0; r < ribYs.length; r++) {
        const rib = makeMesh(`tank_reinforce_rib_${r + 1}`, ribGeo, matFrame);
        rib.position.set(0, ribYs[r], 0);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 3. Bottom Discharge Chute & Gate Flange
    const chuteGeo = makeLatheProfile([
        [0, L.plinthH + 0.04 * S],
        [0.14 * S, L.plinthH + 0.04 * S],
        [0.14 * S, L.plinthH + 0.09 * S],
        [0.11 * S, L.plinthH + 0.11 * S],
        [0.11 * S, L.hopperBotY + 0.04 * S],
        [0, L.hopperBotY + 0.04 * S]
    ], lodSeg(16, 12));
    const dischargeChute = markNamedPart(makeMesh('tank_discharge_chute', chuteGeo, matFrame));
    animGroup.add(dischargeChute);

    const gateFlange = makeMesh(
        'tank_discharge_flange',
        makeRoundedBox(0.32 * S, 0.07 * S, 0.32 * S, 0.014 * S, 1, 2.5),
        matBrass
    );
    gateFlange.position.set(0, L.hopperBotY - 0.03 * S, 0);
    animGroup.add(gateFlange);

    // 4. Front Recessed Ore Sight-Glass Bay + Internal Ore Nuggets
    const sightFrame = markNamedPart(makeMesh(
        'tank_sight_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.28 * S, 0.46 * S, 0.12 * S, 0.042 * S, 0.075 * S, 0.014 * S, { upAxis: '+z' })),
        matFrame
    ));
    sightFrame.position.set(0, L.sightCenterY, L.rTank + 0.012 * S);
    animGroup.add(sightFrame);

    const oreCore = makeMesh(
        'tank_ore_fill_core',
        makeRoundedBox(0.185 * S, 0.31 * S, 0.042 * S, 0.012 * S, 1, 2.4),
        matOre
    );
    oreCore.position.set(0, L.sightCenterY - 0.035 * S, L.rTank + 0.018 * S);
    animGroup.add(oreCore);

    const nuggetSpecs = [
        [-0.045, -0.09, 0.034, matOre],
        [0.048, -0.04, 0.036, matGlow],
        [-0.038, 0.04, 0.032, matOre],
        [0.036, 0.09, 0.028, matGlow]
    ];
    for (let n = 0; n < nuggetSpecs.length; n++) {
        const [nx, ny, nr, nMat] = nuggetSpecs[n];
        const rawRock = makeSmoothBlob(nr * S, { wSeg: 6, hSeg: 5, amp: 0.24, freq: 2.8, seed: 41 + n * 17 });
        const rockGeo = makeFaceted(rawRock);
        const rock = makeMesh(`tank_ore_nugget_${n + 1}`, rockGeo, nMat, false);
        rock.position.set(nx * S, L.sightCenterY + ny * S, L.rTank + 0.042 * S);
        animGroup.add(rock);
    }

    const sightGlass = makeMesh(
        'tank_sight_glass',
        makeRoundedBox(0.20 * S, 0.38 * S, 0.014 * S, 0.004 * S, 1, 2.5),
        matGlass,
        false
    );
    sightGlass.position.set(0, L.sightCenterY, L.rTank + 0.062 * S);
    animGroup.add(sightGlass);

    // Front Upper Stencil Nameplate
    const nameplate = markNamedPart(makeMesh(
        'tank_nameplate',
        makeRoundedBox(0.42 * S, 0.19 * S, 0.055 * S, 0.012 * S, 1, 2.5),
        matFrame
    ));
    nameplate.position.set(0, L.bellyTopY - 0.16 * S, L.rTank + 0.018 * S);
    animGroup.add(nameplate);
    mountSurfaceDecal('tank_stencil_decal', nameplate, matStencil, [0.38 * S, 0.16 * S], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // 5. Left & Right Standard Flanged Pipe Ports (port_a, port_b)
    const pipeFlangeGeo = makeLatheProfile([
        [0, 0],
        [L.rPipe * 0.84, 0],
        [L.rPipe * 0.84, 0.18 * S],
        [L.rPipe * 1.28, 0.18 * S],
        [L.rPipe * 1.28, 0.23 * S],
        [L.rPipe * 0.72, 0.23 * S],
        [0, 0.23 * S]
    ], lodSeg(16, 12));
    const pipeCollarGeo = makeLatheProfile([
        [L.rPipe * 0.82, 0],
        [L.rPipe * 1.18, 0],
        [L.rPipe * 1.18, 0.05 * S],
        [L.rPipe * 0.82, 0.05 * S]
    ], lodSeg(16, 12));

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const portMesh = markNamedPart(makeMesh(`tank_pipe_port_${tag}`, pipeFlangeGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rTank - 0.02 * S), L.portY, 0);
        animGroup.add(portMesh);

        const collar = makeMesh(`tank_pipe_collar_${tag}`, pipeCollarGeo, matBrass);
        collar.rotation.z = -sgn * Math.PI * 0.5;
        collar.position.set(sgn * (L.rTank + 0.02 * S), L.portY, 0);
        animGroup.add(collar);
    }
    pipeFlangeGeo.dispose();
    pipeCollarGeo.dispose();

    // 6. Top Agitator Gearbox & Spinning Rotor (rotor_pivot, aoAxis: radial_y)
    const topGearbox = markNamedPart(makeMesh(
        'tank_top_gearbox',
        makeLatheProfile([
            [0, 0],
            [0.24 * S, 0],
            [0.22 * S, 0.06 * S],
            [0.16 * S, 0.14 * S],
            [0, 0.14 * S]
        ], lodSeg(16, 12)),
        matFrame
    ));
    topGearbox.position.set(0, L.domeTopY - 0.04 * S, 0);
    animGroup.add(topGearbox);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'agitator_rotor',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorHubGeo = makeLatheProfile([
        [0, -0.06 * S],
        [0.095 * S, -0.06 * S],
        [0.095 * S, 0.06 * S],
        [0.065 * S, 0.09 * S],
        [0, 0.09 * S]
    ], lodSeg(14, 10));
    rotorPivot.add(markNamedPart(makeMesh('tank_rotor_hub', rotorHubGeo, matRotorHub)));
    rotorHubGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, L.rRotor - 0.05 * S, 0.008 * S, 1, 2.5));
    for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI) * 0.5;
        const blade = makeMesh(`tank_rotor_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.sin(ang) * (L.rRotor * 0.55), 0.01 * S, Math.cos(ang) * (L.rRotor * 0.55));
        blade.rotation.y = ang;
        blade.rotation.z = 0.24;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 7. Side Mechanical Agitator Drive Cog (gear_pivot, aoAxis: radial_z)
    const driveBox = markNamedPart(makeMesh(
        'tank_side_drive_box',
        makeRoundedBox(0.24 * S, 0.28 * S, 0.22 * S, 0.024 * S, 2, 2.5),
        matFrame
    ));
    driveBox.position.set(L.rTank * 0.78, L.driveGearY, L.rTank * 0.62);
    animGroup.add(driveBox);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.rTank * 0.78, L.driveGearY, L.rTank * 0.62 + 0.145 * S], {
        role: 'drive_gear',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, L.rGear, L.rGear * 0.76, 0.48),
        0.055 * S,
        0.008 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('tank_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([
        [0, -0.042 * S],
        [0.056 * S, -0.042 * S],
        [0.056 * S, 0.042 * S],
        [0, 0.042 * S]
    ], lodSeg(12, 8));
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('tank_drive_hub', gearHubGeo, matGearHub));
    gearHubGeo.dispose();

    // 8. Rear Inspection Hatch, Pressure Relief Pipe & Control Box (Back-3/4 Polish)
    const rearHatch = markNamedPart(makeMesh(
        'tank_rear_hatch',
        makeRoundedBox(0.36 * S, 0.42 * S, 0.08 * S, 0.02 * S, 2, 2.5),
        matFrame
    ));
    rearHatch.position.set(0, L.sightCenterY - 0.04 * S, -(L.rTank + 0.012 * S));
    animGroup.add(rearHatch);

    const rearLatch = makeMesh(
        'tank_rear_latch',
        makeRoundedBox(0.24 * S, 0.045 * S, 0.05 * S, 0.008 * S, 1, 2.5),
        matBrass
    );
    rearLatch.position.set(0, L.sightCenterY - 0.04 * S, -(L.rTank + 0.056 * S));
    animGroup.add(rearLatch);

    const reliefPipeGeo = makeTaperedTube([
        [0.14 * S, L.domeTopY - 0.05 * S, -0.20 * S],
        [0.28 * S, L.domeTopY + 0.02 * S, -0.44 * S],
        [0.36 * S, L.bellyTopY - 0.08 * S, -0.58 * S],
        [0.36 * S, L.bellyBotY + 0.20 * S, -0.58 * S],
        [0.24 * S, L.bellyBotY + 0.10 * S, -0.46 * S]
    ], 0.034 * S, lodSeg(16, 12), lodSeg(8, 6), { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('tank_relief_pipe', reliefPipeGeo, matFrame)));

    // Asymmetric Right-Rear Control Cabinet & Status Beacon Mast (outside rotor sweep)
    const ctrlBox = markNamedPart(makeMesh(
        'tank_control_box',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.28 * S, 0.36 * S, 0.14 * S, 0.03 * S, 0.03 * S, 0.012 * S, { upAxis: '+x' })),
        matFrame
    ));
    ctrlBox.position.set(L.rTank * 0.72, L.plinthH + 0.34 * S, -L.rTank * 0.72);
    animGroup.add(ctrlBox);

    const mastX = 0.44 * S;
    const mastZ = -0.34 * S;
    const mastTopY = L.domeTopY + 0.22 * S;
    makeStrutBetween(
        'tank_beacon_mast',
        [mastX, L.bellyTopY - 0.04 * S, mastZ],
        [mastX, mastTopY, mastZ],
        [0.024 * S, 0.020 * S],
        matFrame,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    const beaconMesh = markNamedPart(makeMesh('tank_status_beacon', new THREE.SphereGeometry(0.056 * S, 10, 8), matGlow, false));
    beaconMesh.position.set(mastX, mastTopY + 0.045 * S, mastZ);
    animGroup.add(beaconMesh);

    // 9. Structure Knob A: Side Access Ladder & Top Safety Guardrail Ring
    if (hasAccessLadder) {
        const ladX = -(L.rTank + 0.10 * S);
        const ladBotY = L.plinthH;
        const ladTopY = L.bellyTopY + 0.24 * S;
        for (const sz of [-1, 1]) {
            const rz = sz * 0.14 * S;
            makeStrutBetween(
                `tank_ladder_rail_${sz > 0 ? 'f' : 'b'}`,
                [ladX, ladBotY, rz],
                [ladX, ladTopY, rz],
                [0.022 * S, 0.022 * S],
                matFrame,
                { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `tank_ladder_brace_top_${sz > 0 ? 'f' : 'b'}`,
                [ladX, L.bellyTopY - 0.08 * S, rz],
                [-(L.rTank - 0.04 * S), L.bellyTopY - 0.08 * S, rz],
                [0.018 * S, 0.018 * S],
                matFrame,
                { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(
                `tank_ladder_brace_mid_${sz > 0 ? 'f' : 'b'}`,
                [ladX, L.bellyBotY + 0.12 * S, rz],
                [-(L.rTank - 0.04 * S), L.bellyBotY + 0.12 * S, rz],
                [0.018 * S, 0.018 * S],
                matFrame,
                { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
            );
        }

        const rungCount = 6;
        const rungStep = (ladTopY - ladBotY - 0.24 * S) / (rungCount - 1);
        for (let r = 0; r < rungCount; r++) {
            const ry = ladBotY + 0.14 * S + r * rungStep;
            makeStrutBetween(
                `tank_ladder_rung_${r + 1}`,
                [ladX, ry, -0.14 * S],
                [ladX, ry, 0.14 * S],
                [0.015 * S, 0.015 * S],
                matBrass,
                { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
            );
        }

        // Top Safety Guardrail Ring (strictly outside rotor_pivot sweep radius)
        const railY = L.bellyTopY + 0.26 * S;
        const railGeo = new THREE.TorusGeometry(L.rCatwalk, 0.020 * S, 8, lodSeg(24, 16));
        railGeo.rotateX(Math.PI * 0.5);
        const topRail = markNamedPart(makeMesh('tank_top_guardrail', railGeo, matBrass));
        topRail.position.set(0, railY, 0);
        animGroup.add(topRail);
        railGeo.dispose();

        const postCount = 6;
        for (let p = 0; p < postCount; p++) {
            const pang = (p / postCount) * Math.PI * 2 + Math.PI / 6;
            const px = Math.cos(pang) * L.rCatwalk;
            const pz = Math.sin(pang) * L.rCatwalk;
            makeStrutBetween(
                `tank_rail_post_${p + 1}`,
                [Math.cos(pang) * (L.rTank * 0.94), L.bellyTopY - 0.02 * S, Math.sin(pang) * (L.rTank * 0.94)],
                [px, railY, pz],
                [0.018 * S, 0.018 * S],
                matFrame,
                { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 10. Structure Knob B: Front-Left Discharge Valve Wheel & Circular Pressure Gauge
    if (hasValveWheel) {
        const vx = -0.34 * S;
        const vz = L.rTank * 0.78;
        makeStrutBetween(
            'tank_valve_manifold_pipe',
            [-0.14 * S, L.valveY, 0.12 * S],
            [vx, L.valveY, vz],
            [0.042 * S, 0.042 * S],
            matFrame,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [vx, L.valveY, vz + 0.065 * S], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: [-360, 360] }
        }));
        const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 16);
        valvePivot.add(markNamedPart(makeMesh('tank_valve_rim', vRimGeo, matValve)));
        vRimGeo.dispose();

        const vSpokeGeo = makeRoundedBox(L.rValve * 1.92, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('tank_valve_spoke_1', vSpokeGeo, matGearHub);
        const sp2 = makeMesh('tank_valve_spoke_2', vSpokeGeo, matGearHub);
        sp2.rotation.z = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        vSpokeGeo.dispose();

        // Circular Pressure Gauge Housing & Clipped Circular Dial Decal
        const gx = -0.34 * S;
        const gy = L.sightCenterY + 0.06 * S;
        const gz = L.rTank * 0.88;
        makeStrutBetween(
            'tank_gauge_stem',
            [gx * 0.78, gy, gz - 0.12 * S],
            [gx, gy, gz],
            [0.024 * S, 0.024 * S],
            matBrass,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
        const gaugeHousingGeo = makeLatheProfile([
            [0, -0.04 * S],
            [L.rGauge, -0.04 * S],
            [L.rGauge, 0.035 * S],
            [L.rGauge * 0.94, 0.042 * S],
            [0, 0.042 * S]
        ], lodSeg(18, 12));
        gaugeHousingGeo.rotateX(Math.PI * 0.5);
        const gaugeHousing = markNamedPart(makeMesh('tank_pressure_gauge_housing', gaugeHousingGeo, matFrame));
        gaugeHousing.position.set(gx, gy, gz);
        animGroup.add(gaugeHousing);

        mountSurfaceDecal('tank_pressure_gauge_dial', gaugeHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        const gaugeBezelGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.013 * S, 8, 16);
        const gaugeBezel = makeMesh('tank_pressure_gauge_bezel', gaugeBezelGeo, matBrass);
        gaugeBezel.position.set(gx, gy, gz + 0.042 * S);
        animGroup.add(gaugeBezel);
        gaugeBezelGeo.dispose();
    }

    // 11. Standard Pipe Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rTank + 0.21 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });
    addSocket('port_b', animGroup, [L.rTank + 0.21 * S, L.portY, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['pipe_port']
    });

    addAutoCollider(plinth, {
        name: 'col_tank_plinth',
        type: 'box',
        parentNode: animGroup,
        layer: 'mechanism'
    });
    addAutoCollider(vesselMesh, {
        name: 'col_tank_vessel',
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'mechanism'
    });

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