// Asset: steampunk_executor_cannon | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Heavy brass-and-iron artillery emplacement with 360-deg yaw carriage, twin hydraulic pitch pistons, recoiling barrel & rear boiler.

export const meta = {
    id: 'steampunk_executor_cannon',
    name: 'Steampunk Executor Cannon',
    pack: 'steampunk',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.45,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'turret_aim', 'pipe_ports'],
    sceneTags: ['steampunk', 'cannon', 'executor', 'artillery', 'turret', 'brass', 'machinery', 'boiler'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'imperial_brass',
            options: ['imperial_brass', 'obsidian_iron', 'copper_forge']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        gearTeeth: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasBoilerShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Imperial Brass Executor',
            values: { colorway: 'imperial_brass', accentColor: '', barrelLength: 1.0, gearTeeth: 12, hasBoilerShield: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Mortar',
            values: { colorway: 'obsidian_iron', accentColor: '', barrelLength: 0.8, gearTeeth: 8, hasBoilerShield: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Siege Executor',
            values: { colorway: 'copper_forge', accentColor: '', barrelLength: 1.3, gearTeeth: 16, hasBoilerShield: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Furnace Overdrive',
            values: { colorway: 'imperial_brass', accentColor: '#FF9E2C', barrelLength: 1.1, gearTeeth: 12, hasBoilerShield: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Unshielded Iron Rail-Cannon',
            values: { colorway: 'obsidian_iron', accentColor: '#00E5FF', barrelLength: 1.2, gearTeeth: 14, hasBoilerShield: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'steampunk_aether_boiler',
        'steampunk_clockwork_turret',
        'steampunk_armored_walker',
        'steampunk_steam_locomotive'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCurvedPatch,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_brass', 'obsidian_iron', 'copper_forge'], 'imperial_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.8, 1.3, 1.0);
    const gearTeeth = clampInt(options.gearTeeth, 8, 16, 12);
    const hasBoilerShield = options.hasBoilerShield !== undefined ? Boolean(options.hasBoilerShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, gearTeeth, hasBoilerShield, nightMode, scale: S });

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
        imperial_brass: {
            iron: '#343A44',
            steel: '#5A6472',
            brass: '#D4A24C',
            copper: '#B86B43',
            base: '#2B2F36',
            leather: '#5A3A22',
            glow: '#FF9E2C',
            lens: '#8FD3F4'
        },
        obsidian_iron: {
            iron: '#282D36',
            steel: '#4D5766',
            brass: '#B8C4D0',
            copper: '#7E8C9E',
            base: '#20242B',
            leather: '#3F3026',
            glow: '#00E5FF',
            lens: '#A8E6FF'
        },
        copper_forge: {
            iron: '#3B3230',
            steel: '#665852',
            brass: '#D98245',
            copper: '#E2B45E',
            base: '#2E2725',
            leather: '#6B3E24',
            glow: '#FF5E3A',
            lens: '#FFE08A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const L = strictLayout({
        S,
        barrelLength,
        gearTeeth,
        hasBoilerShield,
        baseW: 1.56 * S,
        baseH: 0.22 * S,
        baseD: 1.56 * S,
        pedestalH: 0.30 * S,
        rPedestal: 0.56 * S,
        portY: 0.34 * S,
        portX: 0.72 * S,
        turretY: 0.52 * S,
        deckW: 1.18 * S,
        deckH: 0.14 * S,
        deckD: 1.32 * S,
        trunnionX: 0.36 * S,
        trunnionLocalY: 0.58 * S,
        trunnionLocalZ: 0.08 * S,
        rGear: 0.24 * S,
        rBoiler: 0.26 * S,
        boilerZ: -0.44 * S,
        boilerY: 0.42 * S,
        rGauge: 0.105 * S,
        rValve: 0.13 * S,
        recoilBaseZ: 0.24 * S,
        recoilStroke: 0.22 * S,
        barrelLen: 1.24 * S * barrelLength,
        rBarrelBase: 0.175 * S,
        rBarrelMid: 0.142 * S,
        rMuzzle: 0.195 * S
    });

    const matBase = makeMat('mat_exec_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matLeather = makeMat('mat_exec_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matIron = makeMat('mat_exec_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_exec_steel', 'secondary_trim', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_exec_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGearX = makeMat('mat_exec_gear_x', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matGearY = makeMat('mat_exec_gear_y', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCopper = makeMat('mat_exec_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_exec_glass', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_exec_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_exec_base) matByName.mat_exec_base.color.set(p.base);
        if (matByName.mat_exec_leather) matByName.mat_exec_leather.color.set(p.leather);
        if (matByName.mat_exec_iron) matByName.mat_exec_iron.color.set(p.iron);
        if (matByName.mat_exec_steel) matByName.mat_exec_steel.color.set(p.steel);
        if (matByName.mat_exec_brass) matByName.mat_exec_brass.color.set(p.brass);
        if (matByName.mat_exec_gear_x) matByName.mat_exec_gear_x.color.set(p.brass);
        if (matByName.mat_exec_gear_y) matByName.mat_exec_gear_y.color.set(p.brass);
        if (matByName.mat_exec_copper) matByName.mat_exec_copper.color.set(p.copper);
        if (matByName.mat_exec_glass) matByName.mat_exec_glass.color.set(p.lens);
        if (matByName.mat_exec_glow) {
            matByName.mat_exec_glow.color.set(g);
            setDayEmissive(matByName.mat_exec_glow, g, 0.35);
            setNightEmissive(matByName.mat_exec_glow, g, 1.65);
        }
    });

    // ---- 1. Static Plinth, Pedestal & Pipe Intake Ports (below turretY sweep) ----
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI / 4);
        octPts.push([Math.cos(ang) * L.baseW * 0.52, Math.sin(ang) * L.baseD * 0.52]);
    }
    const basePlinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseH, 0.024 * S, { axis: 'y', bevelSegments: 2 }));
    const basePlinth = markNamedPart(makeMesh('exec_base_plinth', basePlinthGeo, matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.42 * S, 0.025 * S, 2, smoothVal, 0.84));
    const boltGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.028 * S], [0.030 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`exec_anchor_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
            foot.position.set(sx * 0.56 * S, 0.085 * S, sz * 0.56 * S);
            foot.rotation.y = Math.atan2(sx, sz);
            animGroup.add(foot);
            const bolt = makeMesh(`exec_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * 0.64 * S, 0.16 * S, sz * 0.64 * S);
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const pedestalGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.12, 0],
        [L.rPedestal * 1.12, 0.05 * S],
        [L.rPedestal * 0.96, 0.09 * S],
        [L.rPedestal * 0.90, L.pedestalH - 0.06 * S],
        [L.rPedestal * 1.02, L.pedestalH - 0.03 * S],
        [L.rPedestal * 1.02, L.pedestalH + 0.02 * S],
        [0, L.pedestalH + 0.02 * S]
    ], 16);
    const pedestalHub = markNamedPart(makeMesh('exec_pedestal_hub', pedestalGeo, matIron));
    pedestalHub.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(pedestalHub);
    pedestalGeo.dispose();

    const slewCollarGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.05, 0],
        [L.rPedestal * 1.05, 0.055 * S],
        [L.rPedestal * 0.98, 0.065 * S],
        [0, 0.065 * S]
    ], 18);
    const slewCollar = makeMesh('exec_slew_collar', slewCollarGeo, matBrass);
    slewCollar.position.set(0, L.turretY - 0.055 * S, 0);
    animGroup.add(slewCollar);
    slewCollarGeo.dispose();

    const plateHost = makeMesh('exec_nameplate_housing', makeRoundedBox(0.46 * S, 0.14 * S, 0.06 * S, 0.012 * S, 1, 2.5), matBrass);
    plateHost.position.set(0, L.baseH * 0.52, L.baseD * 0.49);
    animGroup.add(plateHost);

    const matPlaque = makeCanvasDecal('mat_exec_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MK-IV EXECUTOR', w * 0.5, h * 0.52, w - 36);
    }, { width: 512, height: 160, roughness: 0.45, metalness: 0.25 });
    mountSurfaceDecal('exec_nameplate_decal', plateHost, matPlaque, [0.40 * S, 0.115 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.16 * S],
        [0.145 * S, 0.16 * S],
        [0.145 * S, 0.20 * S],
        [0.095 * S, 0.20 * S],
        [0.095 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`exec_steam_port_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matCopper);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.rPedestal * 0.88), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 2. 360-deg Turret Yaw Carriage ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, 0], {
        role: 'turret_yaw',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.035 * S, 2, smoothVal));
    const turretDeck = markNamedPart(makeMesh('exec_turret_deck', deckGeo, matIron));
    turretDeck.position.set(0, L.deckH * 0.5, -0.08 * S);
    turretYawPivot.add(turretDeck);
    deckGeo.dispose();

    const slewGearGeo = makeBeveledExtrude(makeCogPoints(18, L.rPedestal * 0.96, L.rPedestal * 0.86, 0.45), 0.048 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 });
    const slewGear = makeMesh('exec_slew_ring_gear', slewGearGeo, matGearY);
    slewGear.position.set(0, 0.012 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const cheekPts = [
        [-0.36 * S, 0],
        [0.34 * S, 0],
        [0.24 * S, 0.56 * S],
        [0.08 * S, 0.66 * S],
        [-0.14 * S, 0.66 * S],
        [-0.32 * S, 0.44 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.12 * S, 0.018 * S, { axis: 'x', bevelSegments: 2 }));
    const capGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.115 * S, 0.04 * S], [0.085 * S, 0.062 * S], [0, 0.062 * S]], 12);
    const rivetGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    let cheekL = null;
    let cheekR = null;
    for (const sx of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`exec_trunnion_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matIron));
        cheek.position.set(sx * L.trunnionX, L.deckH - 0.02 * S, L.trunnionLocalZ);
        turretYawPivot.add(cheek);
        if (sx > 0) cheekL = cheek; else cheekR = cheek;

        const cap = makeMesh(`exec_trunnion_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.rotation.z = -sx * Math.PI * 0.5;
        cap.position.set(sx * (L.trunnionX + 0.055 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYawPivot.add(cap);

        for (const rz of [-0.20 * S, 0.20 * S]) {
            const riv = makeMesh(`exec_cheek_rivet_${sx > 0 ? 'l' : 'r'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.trunnionX + 0.062 * S), L.deckH + 0.16 * S, L.trunnionLocalZ + rz);
            turretYawPivot.add(riv);
        }
    }
    cheekGeo.dispose();
    capGeo.dispose();
    rivetGeo.dispose();

    // ---- 3. Rear Pressurized Copper Steam Boiler & Twin Smokestacks (on turretYawPivot) ----
    const boilerGeo = makeLatheProfile([
        [0, 0],
        [L.rBoiler * 0.85, 0],
        [L.rBoiler, 0.08 * S],
        [L.rBoiler, 0.56 * S],
        [L.rBoiler * 0.92, 0.64 * S],
        [L.rBoiler * 0.62, 0.72 * S],
        [0, 0.74 * S]
    ], 16);
    const boilerDrum = markNamedPart(makeMesh('exec_steam_boiler', boilerGeo, matCopper));
    boilerDrum.position.set(0, L.deckH - 0.02 * S, L.boilerZ);
    turretYawPivot.add(boilerDrum);
    boilerGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rBoiler * 1.015, 0.022 * S, 8, 18);
    bandGeo.rotateX(Math.PI * 0.5);
    for (let b = 0; b < 2; b++) {
        const band = makeMesh(`exec_boiler_band_${b + 1}`, bandGeo, matBrass);
        band.position.set(0, L.deckH + (0.16 + b * 0.30) * S, L.boilerZ);
        turretYawPivot.add(band);
    }
    bandGeo.dispose();

    const firebox = makeMesh('exec_furnace_firebox', makeRecessedPanel(0.32 * S, 0.24 * S, 0.14 * S, 0.036 * S, 0.06 * S, 0.012 * S, { face: '-z' }), matIron);
    firebox.position.set(0, L.deckH + 0.18 * S, L.boilerZ - L.rBoiler + 0.02 * S);
    turretYawPivot.add(firebox);

    const furnaceCore = markNamedPart(makeMesh('exec_furnace_core', makeRoundedBox(0.22 * S, 0.14 * S, 0.05 * S, 0.012 * S, 1, 2.5), matGlow, false));
    furnaceCore.position.set(0, L.deckH + 0.18 * S, L.boilerZ - L.rBoiler - 0.01 * S);
    turretYawPivot.add(furnaceCore);

    const stackGeo = makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.058 * S, 0.44 * S],
        [0.092 * S, 0.50 * S],
        [0.088 * S, 0.55 * S],
        [0.052 * S, 0.55 * S],
        [0.052 * S, 0.48 * S],
        [0, 0.48 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const stack = markNamedPart(makeMesh(`exec_smokestack_${sx > 0 ? 'l' : 'r'}`, stackGeo, matIron));
        stack.position.set(sx * 0.24 * S, L.deckH + 0.42 * S, L.boilerZ - 0.14 * S);
        turretYawPivot.add(stack);

        const stackRing = makeMesh(`exec_stack_ring_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.068 * S, 0.016 * S, 8, 14), matBrass);
        stackRing.rotation.x = Math.PI * 0.5;
        stackRing.position.set(sx * 0.24 * S, L.deckH + 0.84 * S, L.boilerZ - 0.14 * S);
        turretYawPivot.add(stackRing);

        const pipePts = [
            [sx * 0.18 * S, L.deckH + 0.44 * S, L.boilerZ + 0.12 * S],
            [sx * 0.34 * S, L.deckH + 0.38 * S, L.boilerZ + 0.28 * S],
            [sx * (L.trunnionX - 0.02 * S), L.trunnionLocalY - 0.14 * S, L.trunnionLocalZ - 0.16 * S],
            [sx * (L.trunnionX - 0.02 * S), L.trunnionLocalY - 0.04 * S, L.trunnionLocalZ]
        ];
        const feedPipe = makeMesh(`exec_steam_pipe_${sx > 0 ? 'l' : 'r'}`, makeTaperedTube(pipePts, 0.032 * S, 12, 8), matCopper);
        turretYawPivot.add(feedPipe);
    }
    stackGeo.dispose();

    // ---- 4. Asymmetric Hero Details: Pressure Gauge, Elevation Gear (X-spin), Valve Wheel (Y-spin), Optic Sight ----
    const gaugePodGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.12, 0],
        [L.rGauge * 1.12, 0.065 * S],
        [L.rGauge * 1.02, 0.075 * S],
        [0, 0.075 * S]
    ], 16);
    gaugePodGeo.rotateZ(-Math.PI * 0.5);
    const gaugePod = markNamedPart(makeMesh('exec_pressure_gauge_pod', gaugePodGeo, matBrass));
    gaugePod.position.set(L.rBoiler - 0.02 * S, L.deckH + 0.34 * S, L.boilerZ + 0.08 * S);
    turretYawPivot.add(gaugePod);
    gaugePodGeo.dispose();

    const matGauge = makeCanvasDecal('mat_exec_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B2F36';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const a = -Math.PI * 1.2 + (t / 8) * Math.PI * 1.4;
            ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#2B2F36';
            ctx2d.lineWidth = t % 2 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2B2F36';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.74, w * 0.42);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    mountSurfaceDecal('exec_pressure_gauge_dial', gaugePod, matGauge, [L.rGauge * 1.76, L.rGauge * 1.76], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYawPivot, [L.trunnionX + 0.125 * S, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'elevation_gear',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sideCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(gearTeeth, L.rGear, L.rGear * 0.78, 0.46), 0.068 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('exec_elevation_cog', sideCogGeo, matGearX)));
    sideCogGeo.dispose();
    const cogHubGeo = makeLatheProfile([[0, -0.055 * S], [0.075 * S, -0.055 * S], [0.075 * S, 0.055 * S], [0, 0.055 * S]], 12);
    cogHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('exec_elevation_hub', cogHubGeo, matIron));
    cogHubGeo.dispose();

    const valveStem = makeMesh('exec_valve_stem', makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.12 * S], [0, 0.12 * S]], 10), matSteel);
    valveStem.position.set(0, L.deckH + 0.70 * S, L.boilerZ);
    turretYawPivot.add(valveStem);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, L.deckH + 0.82 * S, L.boilerZ], {
        role: 'valve_wheel',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.020 * S, 8, 16);
    vRimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('exec_valve_rim', vRimGeo, matGearY)));
    vRimGeo.dispose();
    const vSpokeGeo = makeRoundedBox(L.rValve * 1.9, 0.020 * S, 0.020 * S, 0.005 * S, 1, 2.5);
    const vSp1 = makeMesh('exec_valve_spoke_1', vSpokeGeo, matIron);
    const vSp2 = makeMesh('exec_valve_spoke_2', vSpokeGeo, matIron);
    vSp2.rotation.y = Math.PI * 0.5;
    rotorPivot.add(vSp1, vSp2);
    vSpokeGeo.dispose();

    const sightPost = makeMesh('exec_sight_bracket', makeRoundedBox(0.08 * S, 0.22 * S, 0.10 * S, 0.014 * S, 1, 2.5), matIron);
    sightPost.position.set(-(L.trunnionX + 0.12 * S), L.trunnionLocalY + 0.16 * S, L.trunnionLocalZ - 0.04 * S);
    turretYawPivot.add(sightPost);

    const sightTubeGeo = makeLatheProfile([
        [0, -0.14 * S],
        [0.052 * S, -0.14 * S],
        [0.056 * S, 0.10 * S],
        [0.072 * S, 0.14 * S],
        [0.072 * S, 0.18 * S],
        [0.052 * S, 0.18 * S],
        [0.052 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 12);
    sightTubeGeo.rotateX(Math.PI * 0.5);
    const sightTube = markNamedPart(makeMesh('exec_optic_sight', sightTubeGeo, matBrass));
    sightTube.position.set(-(L.trunnionX + 0.12 * S), L.trunnionLocalY + 0.28 * S, L.trunnionLocalZ - 0.02 * S);
    turretYawPivot.add(sightTube);
    sightTubeGeo.dispose();

    const sightLens = makeMesh('exec_optic_lens', new THREE.SphereGeometry(0.054 * S, 12, 8), matGlass, false);
    sightLens.scale.set(1, 1, 0.45);
    sightLens.position.set(-(L.trunnionX + 0.12 * S), L.trunnionLocalY + 0.28 * S, L.trunnionLocalZ + 0.135 * S);
    turretYawPivot.add(sightLens);

    const ammoCrate = makeMesh('exec_ammo_satchel', makeRoundedBox(0.24 * S, 0.22 * S, 0.34 * S, 0.024 * S, 2, 2.4), matLeather);
    ammoCrate.position.set(-0.44 * S, L.deckH + 0.10 * S, L.boilerZ + 0.02 * S);
    turretYawPivot.add(ammoCrate);

    // ---- 5. Barrel Pitch Cradle & Twin Telescoping Hydraulic Elevation Pistons ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 8] }
    }));

    const breechGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.44 * S, 0.68 * S, 0.042 * S, 2, smoothVal));
    const breechBlock = markNamedPart(makeMesh('exec_breech_cradle', breechGeo, matIron));
    breechBlock.position.set(0, 0, -0.02 * S);
    barrelPitchPivot.add(breechBlock);
    breechGeo.dispose();

    const breechHatch = makeMesh('exec_breech_hatch', makeRoundedBox(0.36 * S, 0.06 * S, 0.40 * S, 0.016 * S, 1, 2.5), matBrass);
    breechHatch.position.set(0, 0.23 * S, -0.04 * S);
    barrelPitchPivot.add(breechHatch);

    const breechLockGeo = new THREE.TorusGeometry(0.11 * S, 0.020 * S, 8, 14);
    const breechLock = makeMesh('exec_breech_lock_wheel', breechLockGeo, matBrass);
    breechLock.position.set(0, 0.02 * S, -0.37 * S);
    barrelPitchPivot.add(breechLock);
    breechLockGeo.dispose();

    const axleGeo = makeLatheProfile([[0, -0.40 * S], [0.072 * S, -0.40 * S], [0.072 * S, 0.40 * S], [0, 0.40 * S]], 12);
    axleGeo.rotateZ(-Math.PI * 0.5);
    barrelPitchPivot.add(makeMesh('exec_trunnion_axle', axleGeo, matSteel));
    axleGeo.dispose();

    for (const sx of [-1, 1]) {
        buildTelescopingPiston(
            `exec_elev_piston_${sx > 0 ? 'l' : 'r'}`,
            turretYawPivot,
            [sx * 0.21 * S, L.deckH - 0.01 * S, 0.36 * S],
            barrelPitchPivot,
            [sx * 0.21 * S, -0.18 * S, 0.24 * S],
            [0.036 * S, 0.022 * S],
            { cylinder: matBrass, rod: matSteel },
            { embed: 0.02 * S, maxStrokeRatio: 0.55 }
        );
    }

    if (hasBoilerShield) {
        const shieldGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.92 * S, 0.62 * S, 0.048 * S, 0.32, 0.12, { segX: 10, segY: 6, oval: 0.22 }));
        const blastShield = markNamedPart(makeMesh('exec_blast_shield', shieldGeo, matIron));
        blastShield.position.set(0, 0.06 * S, 0.34 * S);
        barrelPitchPivot.add(blastShield);
        shieldGeo.dispose();

        const crestGeo = makeRoundedBox(0.52 * S, 0.065 * S, 0.06 * S, 0.014 * S, 1, 2.5);
        const shieldCrest = makeMesh('exec_shield_crest', crestGeo, matBrass);
        shieldCrest.position.set(0, 0.36 * S, 0.32 * S);
        barrelPitchPivot.add(shieldCrest);
        crestGeo.dispose();

        const condGeo = makeLatheProfile([
            [0, -0.22 * S],
            [0.078 * S, -0.20 * S],
            [0.084 * S, 0.20 * S],
            [0.062 * S, 0.24 * S],
            [0, 0.24 * S]
        ], 12);
        condGeo.rotateX(Math.PI * 0.5);
        for (const sx of [-1, 1]) {
            const cond = makeMesh(`exec_side_condenser_${sx > 0 ? 'l' : 'r'}`, condGeo, matCopper);
            cond.position.set(sx * 0.32 * S, -0.04 * S, 0.14 * S);
            barrelPitchPivot.add(cond);
        }
        condGeo.dispose();
    }

    // ---- 6. Prismatic Recoil Barrel Assembly (+Z) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, L.recoilBaseZ], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const barrelGeo = makeLatheProfile([
        [0, -0.08 * S],
        [L.rBarrelBase, -0.08 * S],
        [L.rBarrelBase, L.barrelLen * 0.28],
        [L.rBarrelMid, L.barrelLen * 0.34],
        [L.rBarrelMid * 0.94, L.barrelLen * 0.78],
        [L.rMuzzle * 0.88, L.barrelLen * 0.84],
        [L.rMuzzle, L.barrelLen * 0.94],
        [L.rMuzzle * 0.92, L.barrelLen],
        [L.rBarrelMid * 0.62, L.barrelLen],
        [L.rBarrelMid * 0.62, L.barrelLen - 0.24 * S],
        [0, L.barrelLen - 0.24 * S]
    ], 18);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMain = markNamedPart(makeMesh('exec_cannon_barrel', barrelGeo, matSteel));
    recoilPivot.add(barrelMain);
    barrelGeo.dispose();

    const ringRadii = [L.rBarrelBase * 1.08, L.rBarrelMid * 1.12, L.rBarrelMid * 1.08];
    const ringFracs = [0.22, 0.50, 0.72];
    for (let i = 0; i < 3; i++) {
        const rGeo = new THREE.TorusGeometry(ringRadii[i], 0.026 * S, 8, 18);
        const ring = makeMesh(`exec_barrel_band_${i + 1}`, rGeo, matBrass);
        ring.position.set(0, 0, L.barrelLen * ringFracs[i]);
        recoilPivot.add(ring);
        rGeo.dispose();
    }

    const ventSleeveGeo = makeLatheProfile([
        [0, L.barrelLen * 0.53],
        [L.rBarrelMid * 1.01, L.barrelLen * 0.53],
        [L.rBarrelMid * 1.01, L.barrelLen * 0.69],
        [0, L.barrelLen * 0.69]
    ], 16);
    ventSleeveGeo.rotateX(Math.PI * 0.5);
    const ventSleeve = markNamedPart(makeMesh('exec_barrel_glow_vents', ventSleeveGeo, matGlow, false));
    recoilPivot.add(ventSleeve);
    ventSleeveGeo.dispose();

    const shroudRibGeo = makeRoundedBox(0.036 * S, 0.036 * S, L.barrelLen * 0.24, 0.008 * S, 1, 2.5);
    for (let r = 0; r < 6; r++) {
        const ang = (r / 6) * Math.PI * 2;
        const rib = makeMesh(`exec_barrel_rib_${r + 1}`, shroudRibGeo, matIron);
        rib.position.set(Math.cos(ang) * (L.rBarrelMid * 1.02), Math.sin(ang) * (L.rBarrelMid * 1.02), L.barrelLen * 0.61);
        rib.rotation.z = ang;
        recoilPivot.add(rib);
    }
    shroudRibGeo.dispose();

    const muzzleRingGeo = new THREE.TorusGeometry(L.rMuzzle * 0.99, 0.028 * S, 8, 18);
    const muzzleBrake = markNamedPart(makeMesh('exec_muzzle_crown', muzzleRingGeo, matBrass));
    muzzleBrake.position.set(0, 0, L.barrelLen * 0.94);
    recoilPivot.add(muzzleBrake);
    muzzleRingGeo.dispose();

    const frontSight = makeMesh('exec_front_sight', makeRoundedBox(0.032 * S, 0.085 * S, 0.11 * S, 0.008 * S, 1, 2.5), matBrass);
    frontSight.position.set(0, L.rMuzzle * 1.02, L.barrelLen * 0.92);
    recoilPivot.add(frontSight);

    const recupGeo = makeLatheProfile([
        [0, -0.06 * S],
        [0.052 * S, -0.06 * S],
        [0.052 * S, L.barrelLen * 0.52],
        [0.036 * S, L.barrelLen * 0.56],
        [0, L.barrelLen * 0.56]
    ], 10);
    recupGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const recup = makeMesh(`exec_recoil_recuperator_${sx > 0 ? 'l' : 'r'}`, recupGeo, matCopper);
        recup.position.set(sx * 0.115 * S, -0.155 * S, 0);
        recoilPivot.add(recup);
    }
    recupGeo.dispose();

    // ---- 7. Strongly-Bound Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.barrelLen + 0.04 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, pedestalHub], {
        name: 'col_exec_base', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider([turretDeck, boilerDrum, cheekL, cheekR], {
        name: 'col_exec_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism'
    });
    addAutoCollider([barrelMain, muzzleBrake], {
        name: 'col_exec_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism'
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