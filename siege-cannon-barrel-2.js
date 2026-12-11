// Asset: siege_cannon_barrel | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (defense_turret_rts) | Rig: rotary_mechanism
// Features: Watertight bored lathe siege barrel, 360-deg oak/iron carriage, elevation & recoil rig, heraldic blast shield

export const meta = {
    id: 'siege_cannon_barrel',
    name: 'Siege Cannon Barrel',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['turret_weapon', 'rotary_machinery', 'siege_artillery'],
    sceneTags: ['cannon', 'siege', 'artillery', 'turret', 'tower_defense', 'medieval', 'barrel'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_bastion', options: ['iron_bastion', 'royal_bronze', 'obsidian_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasGunShield: { type: 'boolean', group: 'structure', default: true },
        hasReinforceBands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Bastion Siege', values: { colorway: 'iron_bastion', accentColor: '', barrelLength: 1.0, hasGunShield: true, hasReinforceBands: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Carronade', values: { colorway: 'royal_bronze', accentColor: '', barrelLength: 0.80, hasGunShield: false, hasReinforceBands: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Bombard', values: { colorway: 'obsidian_siege', accentColor: '', barrelLength: 1.25, hasGunShield: true, hasReinforceBands: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Siege Embers', values: { colorway: 'obsidian_siege', accentColor: '#FF9E2C', barrelLength: 1.05, hasGunShield: true, hasReinforceBands: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Royal Culverin', values: { colorway: 'royal_bronze', accentColor: '#00E5FF', barrelLength: 1.15, hasGunShield: false, hasReinforceBands: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_stone_bastion', 'siege_cannonball_crate', 'iron_ramrod_rack', 'fortress_powder_keg'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_bastion', 'royal_bronze', 'obsidian_siege'], 'iron_bastion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.80, 1.25, 1.0);
    const hasGunShield = options.hasGunShield !== undefined ? Boolean(options.hasGunShield) : true;
    const hasReinforceBands = options.hasReinforceBands !== undefined ? Boolean(options.hasReinforceBands) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasGunShield, hasReinforceBands, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        iron_bastion: { barrel: '#3A414A', brass: '#D4A24C', wood: '#7C512D', stone: '#6E7682', iron: '#2A3038', glow: '#FF9E2C', heraldBg: '#2B3A55' },
        royal_bronze: { barrel: '#6E5538', brass: '#E2B45A', wood: '#8B5B34', stone: '#868A92', iron: '#383E48', glow: '#FF7A29', heraldBg: '#8B2635' },
        obsidian_siege: { barrel: '#272C34', brass: '#B88940', wood: '#5A3A22', stone: '#545B66', iron: '#1E222A', glow: '#FF5E2B', heraldBg: '#232832' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_bastion;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthR: 1.08 * S,
        plinthH: 0.24 * S,
        trackH: 0.065 * S,
        yawY: 0.305 * S,
        deckR: 0.82 * S,
        deckH: 0.095 * S,
        cheekX: 0.34 * S,
        cheekThick: 0.11 * S,
        trunnionLocalY: 0.66 * S,
        trunnionLocalZ: 0.10 * S,
        breechLen: 0.68 * S * barrelLength,
        chaseLen: 1.18 * S * barrelLength,
        rBarrelRear: 0.225 * S,
        rBarrelMid: 0.188 * S,
        rBarrelFront: 0.152 * S,
        rMuzzle: 0.195 * S,
        rBore: 0.112 * S,
        rTrunnion: 0.068 * S,
        rWheel: 0.145 * S,
        rBall: 0.088 * S,
        recoilStroke: 0.22 * S,
        pitchPreviewRad: -0.14,
        hasGunShield,
        hasReinforceBands
    });

    const matBarrel = makeMat('mat_siege_barrel', 'metal_hardware', {
        color: pal.barrel,
        roughness: 0.34,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_siege_brass', 'secondary_trim', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matWheelBrass = makeMat('mat_siege_wheel_brass', 'secondary_trim', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoAxis: 'radial_x'
    });
    const matIron = makeMat('mat_siege_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.42,
        metalness: 0.52,
        hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matWood = makeMat('mat_siege_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.76,
        metalness: 0.04,
        microKind: 'wood'
    });
    const matStone = makeMat('mat_siege_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.03,
        microKind: 'stone'
    });
    const matBoreDark = makeMat('mat_siege_bore', 'primary_surface', {
        color: '#14171C',
        roughness: 0.92,
        metalness: 0.10
    });
    const matWool = makeMat('mat_siege_wool', 'cloth_accent', {
        color: '#D8CDB8',
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_siege_ember', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_siege_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldBg,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5'
        });
    }, { width: 512, height: 512, roughness: 0.46, metalness: 0.25 });

    const matPlaque = makeCanvasDecal('mat_siege_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A231B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 42px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('NO. IV', w * 0.5, h * 0.38, w - 56);
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('SIEGE FOUNDRY', w * 0.5, h * 0.68, w - 56);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_bastion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_siege_barrel) matByName.mat_siege_barrel.color.set(p.barrel);
        if (matByName.mat_siege_brass) matByName.mat_siege_brass.color.set(p.brass);
        if (matByName.mat_siege_wheel_brass) matByName.mat_siege_wheel_brass.color.set(p.brass);
        if (matByName.mat_siege_iron) matByName.mat_siege_iron.color.set(p.iron);
        if (matByName.mat_siege_wood) matByName.mat_siege_wood.color.set(p.wood);
        if (matByName.mat_siege_stone) matByName.mat_siege_stone.color.set(p.stone);
        if (matByName.mat_siege_ember) {
            matByName.mat_siege_ember.color.set(g);
            setDayEmissive(matByName.mat_siege_ember, g, 0.28);
            setNightEmissive(matByName.mat_siege_ember, g, 1.65);
        }
    });

    // 1. Static Stone Bastion Plinth & Iron Traverse Track (strictly below yawY)
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.plinthR, 0],
        [L.plinthR, L.plinthH * 0.62],
        [L.plinthR * 0.94, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('siege_stone_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const trackGeo = makeLatheProfile([
        [0, L.plinthH - 0.012 * S],
        [L.deckR + 0.06 * S, L.plinthH - 0.012 * S],
        [L.deckR + 0.06 * S, L.plinthH + L.trackH * 0.55],
        [L.deckR + 0.02 * S, L.plinthH + L.trackH],
        [0, L.plinthH + L.trackH]
    ], 24);
    const trackMesh = markNamedPart(makeMesh('siege_traverse_track', trackGeo, matIron));
    animGroup.add(trackMesh);

    const anchorBoltGeo = makeRoundedBox(0.055 * S, 0.032 * S, 0.055 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i + 0.5) * (Math.PI * 0.25);
        const rBolt = L.plinthR * 0.87;
        const bolt = makeMesh(`siege_plinth_bolt_${i + 1}`, anchorBoltGeo, matIron);
        bolt.position.set(Math.cos(ang) * rBolt, L.plinthH + 0.008 * S, Math.sin(ang) * rBolt);
        bolt.rotation.y = -ang;
        animGroup.add(bolt);
    }
    anchorBoltGeo.dispose();

    // Asymmetric static plinth detail: low cannonball tray (strictly below yawY)
    const trayMesh = makeMesh('siege_ammo_tray', makeRoundedBox(0.32 * S, 0.055 * S, 0.28 * S, 0.012 * S, 2, 2.4), matIron);
    trayMesh.position.set(-0.66 * S, L.plinthH + 0.02 * S, 0.56 * S);
    trayMesh.rotation.y = -0.35;
    animGroup.add(trayMesh);

    const ballGeo = new THREE.SphereGeometry(L.rBall, 12, 10);
    const ballOffsets = [
        [-0.082 * S, 0.065 * S, -0.052 * S],
        [0.082 * S, 0.065 * S, -0.052 * S],
        [0, 0.065 * S, 0.082 * S]
    ];
    for (let b = 0; b < ballOffsets.length; b++) {
        const [bx, by, bz] = ballOffsets[b];
        const ball = makeMesh(`siege_cannonball_${b + 1}`, ballGeo, matIron);
        ball.position.set(bx, by, bz);
        trayMesh.add(ball);
    }
    ballGeo.dispose();

    // 2. 360-deg Turntable & Oak/Iron Siege Carriage (turret_yaw_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S],
        [L.deckR, -0.012 * S],
        [L.deckR, L.deckH * 0.72],
        [L.deckR * 0.96, L.deckH],
        [0, L.deckH]
    ], 20));
    const deckMesh = markNamedPart(makeMesh('siege_turntable_deck', deckGeo, matWood));
    turretYawPivot.add(deckMesh);

    const deckBandGeo = new THREE.TorusGeometry(L.deckR - 0.004 * S, 0.024 * S, 8, 24);
    deckBandGeo.rotateX(Math.PI * 0.5);
    const deckBand = makeMesh('siege_turntable_rim', deckBandGeo, matIron);
    deckBand.position.set(0, L.deckH * 0.45, 0);
    turretYawPivot.add(deckBand);
    deckBandGeo.dispose();

    // Sculpted stepped oak siege carriage cheeks (axis: 'x' maps 2D (u, v) -> (-w, v, u), u -> +Z)
    const cheekPts = [
        [-0.68 * S, L.deckH - 0.015 * S],
        [0.46 * S, L.deckH - 0.015 * S],
        [0.42 * S, L.trunnionLocalY + 0.04 * S],
        [-0.08 * S, L.trunnionLocalY + 0.04 * S],
        [-0.14 * S, L.trunnionLocalY - 0.11 * S],
        [-0.36 * S, L.trunnionLocalY - 0.11 * S],
        [-0.42 * S, L.trunnionLocalY - 0.25 * S],
        [-0.62 * S, L.trunnionLocalY - 0.25 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
    const rivetGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
    const strapGeo = makeRoundedBox(L.cheekThick + 0.018 * S, 0.045 * S, 0.52 * S, 0.008 * S, 1, 2.5);
    const capGeo = makeRoundedBox(L.cheekThick + 0.022 * S, 0.075 * S, 0.17 * S, 0.018 * S, 2, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`siege_carriage_cheek_${tag}`, cheekGeo, matWood));
        cheek.position.set(sgn * L.cheekX, 0, 0);
        turretYawPivot.add(cheek);

        const strap = makeMesh(`siege_cheek_strap_${tag}`, strapGeo, matIron);
        strap.position.set(sgn * L.cheekX, L.deckH + 0.15 * S, -0.06 * S);
        turretYawPivot.add(strap);

        const cap = makeMesh(`siege_trunnion_cap_${tag}`, capGeo, matIron);
        cap.position.set(sgn * L.cheekX, L.trunnionLocalY + 0.065 * S, L.trunnionLocalZ);
        turretYawPivot.add(cap);

        for (let r = 0; r < 3; r++) {
            const rv = makeMesh(`siege_cheek_rivet_${tag}_${r + 1}`, rivetGeo, matBrass);
            rv.position.set(sgn * (L.cheekX + L.cheekThick * 0.5 + 0.006 * S), L.deckH + 0.15 * S, -0.24 * S + r * 0.18 * S);
            turretYawPivot.add(rv);
        }
    }
    cheekGeo.dispose();
    rivetGeo.dispose();
    strapGeo.dispose();
    capGeo.dispose();

    // Front & rear oak transoms + brass foundry plaque on rear transom
    const transomW = L.cheekX * 2 + 0.02 * S;
    const frontTransom = makeMesh('siege_front_transom', makeRoundedBox(transomW, 0.24 * S, 0.18 * S, 0.018 * S, 2, 2.4), matWood);
    frontTransom.position.set(0, L.deckH + 0.11 * S, 0.28 * S);
    turretYawPivot.add(frontTransom);

    const rearTransom = markNamedPart(makeMesh('siege_rear_transom', makeRoundedBox(transomW, 0.26 * S, 0.20 * S, 0.018 * S, 2, 2.4), matWood));
    rearTransom.position.set(0, L.deckH + 0.12 * S, -0.50 * S);
    turretYawPivot.add(rearTransom);

    mountSurfaceDecal('siege_foundry_plaque', rearTransom, matPlaque, [0.34 * S, 0.16 * S], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        parent: turretYawPivot
    });

    // Elevation screw pedestal & threaded quoin support under breech
    const elevBlock = makeMesh('siege_elev_gearbox', makeRoundedBox(0.24 * S, 0.16 * S, 0.22 * S, 0.018 * S, 2, 2.4), matIron);
    elevBlock.position.set(0, L.deckH + 0.07 * S, -0.22 * S);
    turretYawPivot.add(elevBlock);

    const elevScrew = makeMesh('siege_elev_screw', makeLatheProfile([
        [0, 0],
        [0.045 * S, 0],
        [0.045 * S, 0.30 * S],
        [0.075 * S, 0.33 * S],
        [0.075 * S, 0.38 * S],
        [0, 0.38 * S]
    ], 12), matBrass);
    elevScrew.position.set(0, L.deckH + 0.13 * S, -0.22 * S);
    turretYawPivot.add(elevScrew);

    // Asymmetric Right (-X): Rotating brass elevation handwheel & side axle
    const elevShaft = makeStrutBetween('siege_elev_axle', [0, L.deckH + 0.10 * S, -0.22 * S], [-(L.cheekX + 0.14 * S), L.deckH + 0.10 * S, -0.22 * S], 0.026 * S, matIron, {
        embed: 0.015 * S,
        parent: turretYawPivot
    });
    elevShaft.castShadow = true;

    const wheelPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [-(L.cheekX + 0.14 * S), L.deckH + 0.10 * S, -0.22 * S], {
        role: 'elevation_handwheel',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
    }));
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.020 * S, 8, 18);
    wheelRimGeo.rotateY(Math.PI * 0.5);
    wheelPivot.add(makeMesh('siege_elev_wheel_rim', wheelRimGeo, matWheelBrass));
    wheelRimGeo.dispose();

    const wheelHubGeo = makeLatheProfile([[0, -0.032 * S], [0.042 * S, -0.032 * S], [0.042 * S, 0.032 * S], [0, 0.032 * S]], 10);
    wheelHubGeo.rotateZ(Math.PI * 0.5);
    wheelPivot.add(makeMesh('siege_elev_wheel_hub', wheelHubGeo, matIron));
    wheelHubGeo.dispose();

    const spokeGeo = makeRoundedBox(0.020 * S, L.rWheel * 1.9, 0.022 * S, 0.005 * S, 1, 2.5);
    const sp1 = makeMesh('siege_elev_spoke_1', spokeGeo, matWheelBrass);
    const sp2 = makeMesh('siege_elev_spoke_2', spokeGeo, matWheelBrass);
    sp2.rotation.x = Math.PI * 0.5;
    wheelPivot.add(sp1, sp2);
    spokeGeo.dispose();

    // Asymmetric Left (+X): Ramrod loading staff in iron clips + glowing fuse lantern
    const ramrodX = L.cheekX + L.cheekThick * 0.5 + 0.055 * S;
    const ramrodY = L.deckH + 0.24 * S;
    const ramrodShaft = makeMesh('siege_ramrod_shaft', makeLatheProfile([
        [0, -0.58 * S],
        [0.018 * S, -0.58 * S],
        [0.018 * S, 0.44 * S],
        [0, 0.44 * S]
    ], 10), matWood);
    ramrodShaft.rotation.x = Math.PI * 0.5;
    ramrodShaft.position.set(ramrodX, ramrodY, -0.08 * S);
    turretYawPivot.add(ramrodShaft);

    const spongeGeo = makeLatheProfile([
        [0, 0],
        [0.055 * S, 0.02 * S],
        [0.058 * S, 0.14 * S],
        [0.042 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 12);
    spongeGeo.rotateX(Math.PI * 0.5);
    const spongeHead = makeMesh('siege_ramrod_sponge', spongeGeo, matWool);
    spongeHead.position.set(ramrodX, ramrodY, 0.34 * S);
    turretYawPivot.add(spongeHead);
    spongeGeo.dispose();

    const clipGeo = makeRoundedBox(0.085 * S, 0.048 * S, 0.036 * S, 0.008 * S, 1, 2.5);
    for (const cz of [-0.34 * S, 0.16 * S]) {
        const clip = makeMesh(`siege_ramrod_clip_${cz > 0 ? 'f' : 'r'}`, clipGeo, matIron);
        clip.position.set(ramrodX - 0.025 * S, ramrodY, cz);
        turretYawPivot.add(clip);
    }
    clipGeo.dispose();

    // Fuse lantern on left rear cheek
    const lanternArm = makeStrutBetween('siege_lantern_bracket', [L.cheekX + 0.03 * S, L.deckH + 0.32 * S, -0.52 * S], [L.cheekX + 0.18 * S, L.deckH + 0.38 * S, -0.56 * S], 0.016 * S, matIron, {
        embed: 0.014 * S,
        parent: turretYawPivot
    });
    lanternArm.castShadow = true;

    const lanternCap = makeMesh('siege_lantern_cap', makeLatheProfile([
        [0, 0],
        [0.068 * S, 0],
        [0.052 * S, 0.045 * S],
        [0, 0.068 * S]
    ], 8), matIron);
    lanternCap.position.set(L.cheekX + 0.18 * S, L.deckH + 0.32 * S, -0.56 * S);
    turretYawPivot.add(lanternCap);

    const lanternCore = makeMesh('siege_lantern_ember', new THREE.SphereGeometry(0.046 * S, 10, 8), matEmber, false);
    lanternCore.position.set(L.cheekX + 0.18 * S, L.deckH + 0.285 * S, -0.56 * S);
    turretYawPivot.add(lanternCore);

    // Optional Armored Gun Shield with open upper-center embrasure + 512px heraldic decal
    if (L.hasGunShield) {
        const shieldZ = 0.48 * S;
        const lowerShield = markNamedPart(makeMesh('siege_shield_lower', bakeConvexEdgeHighlight(makeRoundedBox(1.06 * S, 0.34 * S, 0.055 * S, 0.012 * S, 2, 2.4)), matIron));
        lowerShield.position.set(0, L.deckH + 0.21 * S, shieldZ);
        lowerShield.rotation.x = -0.12;
        turretYawPivot.add(lowerShield);

        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.50 * S, 0.055 * S, 0.012 * S, 2, 2.4));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wing = markNamedPart(makeMesh(`siege_shield_wing_${tag}`, wingGeo, matIron));
            wing.position.set(sgn * 0.38 * S, L.deckH + 0.58 * S, shieldZ - 0.04 * S);
            wing.rotation.x = -0.12;
            turretYawPivot.add(wing);

            makeStrutBetween(`siege_shield_brace_${tag}`, [sgn * L.cheekX, L.deckH + 0.36 * S, 0.26 * S], [sgn * 0.36 * S, L.deckH + 0.52 * S, shieldZ - 0.04 * S], 0.022 * S, matIron, {
                embed: 0.018 * S,
                parent: turretYawPivot
            });

            if (sgn > 0) {
                mountSurfaceDecal('siege_shield_heraldry', wing, matHeraldry, [0.22 * S, 0.28 * S], {
                    face: '+z',
                    surfaceOffset: 0.005 * S,
                    parent: turretYawPivot
                });
            }
        }
        wingGeo.dispose();
    }

    // 3. Elevation Pitch & Linear Recoil Assembly (barrel_pitch_pivot -> recoil_pivot)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 8] }
    }));

    const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [L.pitchPreviewRad, 0, 0] });

    // Trunnion axle & recoil cradle slide rail (non-recoiling, pitches with barrel)
    const trunnionGeo = makeLatheProfile([
        [0, -(L.cheekX + 0.075 * S)],
        [L.rTrunnion, -(L.cheekX + 0.075 * S)],
        [L.rTrunnion, L.cheekX + 0.075 * S],
        [0, L.cheekX + 0.075 * S]
    ], 14);
    trunnionGeo.rotateZ(Math.PI * 0.5);
    const trunnionAxle = markNamedPart(makeMesh('siege_trunnion_axle', trunnionGeo, matIron));
    barrelPitchOffset.add(trunnionAxle);
    trunnionGeo.dispose();

    const cradleRail = makeMesh('siege_recoil_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.095 * S, 0.72 * S, 0.018 * S, 2, 2.4)), matIron);
    cradleRail.position.set(0, -L.rBarrelRear * 0.78, -0.06 * S);
    barrelPitchOffset.add(cradleRail);

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchOffset, [0, 0, 0], {
        role: 'barrel_recoil',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Hero Siege Cannon Barrel (watertight bored lathe along +Z)
    const zCascabel = -L.breechLen - 0.16 * S;
    const zBreech = -L.breechLen;
    const zReinforce1 = -L.breechLen * 0.32;
    const zReinforce2 = L.chaseLen * 0.34;
    const zNeck = L.chaseLen * 0.84;
    const zMuzzleSwell = L.chaseLen * 0.93;
    const zMuzzleFace = L.chaseLen;
    const zBoreBack = -L.breechLen * 0.42;

    const barrelProfile = [
        [0, zCascabel],
        [0.072 * S, zCascabel + 0.025 * S],
        [0.088 * S, zCascabel + 0.075 * S],
        [0.056 * S, zCascabel + 0.125 * S],
        [0.145 * S, zBreech - 0.02 * S],
        [L.rBarrelRear, zBreech + 0.03 * S],
        [L.rBarrelRear * 0.98, zReinforce1],
        [L.rBarrelMid, zReinforce1 + 0.035 * S],
        [L.rBarrelMid * 0.92, zReinforce2],
        [L.rBarrelFront * 1.06, zReinforce2 + 0.03 * S],
        [L.rBarrelFront, zNeck],
        [L.rMuzzle, zMuzzleSwell],
        [L.rMuzzle * 0.96, zMuzzleFace - 0.02 * S],
        [L.rMuzzle * 0.86, zMuzzleFace],
        [L.rBore, zMuzzleFace],
        [L.rBore * 0.96, zBoreBack + 0.04 * S],
        [0, zBoreBack]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, 24);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('siege_cannon_barrel_body', barrelGeo, matBarrel));
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    // Inner bore dark backplate + ember glow core
    const boreGlow = makeMesh('siege_bore_ember_core', new THREE.CylinderGeometry(L.rBore * 0.84, L.rBore * 0.84, 0.04 * S, 14), matEmber, false);
    boreGlow.rotation.x = Math.PI * 0.5;
    boreGlow.position.set(0, 0, zBoreBack + 0.055 * S);
    recoilPivot.add(boreGlow);

    const borePlug = makeMesh('siege_bore_liner', new THREE.CylinderGeometry(L.rBore * 0.94, L.rBore * 0.94, 0.03 * S, 14), matBoreDark, false);
    borePlug.rotation.x = Math.PI * 0.5;
    borePlug.position.set(0, 0, zBoreBack + 0.025 * S);
    recoilPivot.add(borePlug);

    // Breech cascabel iron breeching ring & recoil guide shoes
    const cascabelRing = makeMesh('siege_cascabel_ring', new THREE.TorusGeometry(0.068 * S, 0.016 * S, 8, 16), matIron);
    cascabelRing.rotation.y = Math.PI * 0.5;
    cascabelRing.position.set(0, -0.02 * S, zCascabel - 0.025 * S);
    recoilPivot.add(cascabelRing);

    const shoeGeo = makeRoundedBox(0.36 * S, 0.055 * S, 0.14 * S, 0.010 * S, 1, 2.5);
    for (const sz of [-0.26 * S, 0.14 * S]) {
        const shoe = makeMesh(`siege_recoil_shoe_${sz > 0 ? 'f' : 'r'}`, shoeGeo, matBrass);
        shoe.position.set(0, -L.rBarrelRear * 0.72, sz);
        recoilPivot.add(shoe);
    }
    shoeGeo.dispose();

    // Touch-hole ignition vent boss & glowing fuse ember on top of breech
    const ventBoss = makeMesh('siege_vent_boss', makeRoundedBox(0.095 * S, 0.055 * S, 0.11 * S, 0.012 * S, 2, 2.4), matBrass);
    ventBoss.position.set(0, L.rBarrelRear + 0.005 * S, zBreech + 0.18 * S);
    recoilPivot.add(ventBoss);

    const ventEmber = makeMesh('siege_vent_ember', new THREE.SphereGeometry(0.026 * S, 10, 8), matEmber, false);
    ventEmber.position.set(0, L.rBarrelRear + 0.036 * S, zBreech + 0.18 * S);
    recoilPivot.add(ventEmber);

    // Optional Brass Reinforcing Bands, Lifting Dolphins & Iron Sights
    if (L.hasReinforceBands) {
        const bandSpecs = [
            { z: zBreech + 0.06 * S, r: L.rBarrelRear + 0.012 * S, tube: 0.024 * S },
            { z: zReinforce1 + 0.01 * S, r: L.rBarrelRear * 0.99, tube: 0.022 * S },
            { z: zReinforce2 + 0.01 * S, r: L.rBarrelMid * 0.94, tube: 0.020 * S },
            { z: zNeck - 0.01 * S, r: L.rBarrelFront + 0.010 * S, tube: 0.020 * S }
        ];
        for (let i = 0; i < bandSpecs.length; i++) {
            const bs = bandSpecs[i];
            const bGeo = new THREE.TorusGeometry(bs.r, bs.tube, 10, 24);
            const band = markNamedPart(makeMesh(`siege_barrel_band_${i + 1}`, bGeo, matBrass));
            band.position.set(0, 0, bs.z);
            recoilPivot.add(band);
            bGeo.dispose();
        }

        // Twin bronze lifting dolphin handles
        for (const sgn of [-1, 1]) {
            const dx = sgn * 0.088 * S;
            const yBase = L.rBarrelMid * 0.88;
            const dolphinGeo = makeTaperedTube([
                [dx, yBase - 0.02 * S, -0.10 * S],
                [dx * 1.06, yBase + 0.095 * S, -0.05 * S],
                [dx * 1.06, yBase + 0.105 * S, 0.09 * S],
                [dx, yBase - 0.02 * S, 0.15 * S]
            ], [0.022 * S, 0.026 * S, 0.024 * S, 0.020 * S], 12, 8);
            recoilPivot.add(makeMesh(`siege_lifting_dolphin_${sgn > 0 ? 'l' : 'r'}`, dolphinGeo, matBrass));
            dolphinGeo.dispose();
        }

        // Rear leaf sight & front muzzle foresight blade
        const rearSight = makeMesh('siege_rear_sight', makeRoundedBox(0.068 * S, 0.052 * S, 0.028 * S, 0.006 * S, 1, 2.5), matBrass);
        rearSight.position.set(0, L.rBarrelRear + 0.028 * S, zBreech + 0.06 * S);
        recoilPivot.add(rearSight);

        const frontSight = makeMesh('siege_front_sight', makeRoundedBox(0.022 * S, 0.058 * S, 0.055 * S, 0.005 * S, 1, 2.5), matBrass);
        frontSight.position.set(0, L.rMuzzle + 0.015 * S, zMuzzleSwell);
        recoilPivot.add(frontSight);
    }

    // 4. Strongly-Bound Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, zMuzzleFace + 0.02 * S], [0, 0, 0], {
        accepts: ['vfx_muzzle']
    });
    addSocket('slot_1', turretYawPivot, [-0.54 * S, L.deckH + 0.04 * S, -0.42 * S], [0, 0, 0], {
        accepts: ['projectile']
    });

    addAutoCollider(plinthMesh, { name: 'col_siege_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([deckMesh, rearTransom, frontTransom], { name: 'col_siege_carriage', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(barrelMesh, { name: 'col_siege_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}