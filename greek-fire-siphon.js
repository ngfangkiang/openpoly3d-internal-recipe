// Asset: greek_fire_siphon | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Blueprint: Byzantine naval/fortress Greek Fire Siphon swivel turret on stepped marble-oak plinth
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + pump_pivot)

export const meta = {
    id: 'greek_fire_siphon',
    name: 'Greek Fire Siphon',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_machinery', 'night_embers', 'equippable_sockets'],
    sceneTags: ['greek_fire', 'siphon', 'turret', 'byzantine', 'greco_roman', 'flamethrower', 'siege', 'naval', 'vinyl_chibi'],
    region: ['mediterranean'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'byzantine_bronze', options: ['byzantine_bronze', 'imperial_crimson', 'verdigris_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.2, max: 2.0, step: 0.15 },
        hasShield: { type: 'boolean', group: 'structure', default: true },
        hasReserveAmphora: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Byzantine Bronze Siphon', values: { colorway: 'byzantine_bronze', accentColor: '', barrelLength: 1.55, hasShield: true, hasReserveAmphora: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Deck Siphon', values: { colorway: 'verdigris_navy', accentColor: '', barrelLength: 1.2, hasShield: false, hasReserveAmphora: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Siege Siphon', values: { colorway: 'imperial_crimson', accentColor: '', barrelLength: 2.0, hasShield: true, hasReserveAmphora: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ignited Siphon', values: { colorway: 'byzantine_bronze', accentColor: '#FF6D00', barrelLength: 1.7, hasShield: true, hasReserveAmphora: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unshielded Crimson Battery', values: { colorway: 'imperial_crimson', accentColor: '#FF9E2C', barrelLength: 1.55, hasShield: false, hasReserveAmphora: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['greco_roman_watchtower', 'byzantine_naphtha_jar', 'roman_ballista_turret', 'greco_roman_marble_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['byzantine_bronze', 'imperial_crimson', 'verdigris_navy'], 'byzantine_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 1.2, 2.0, 1.55);
    const hasShield = options.hasShield !== undefined ? Boolean(options.hasShield) : true;
    const hasReserveAmphora = options.hasReserveAmphora !== undefined ? Boolean(options.hasReserveAmphora) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasShield, hasReserveAmphora, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        byzantine_bronze: {
            marble: '#E5DDD0', oak: '#7B4F2B', bronze: '#C48A3F', brass: '#E2B454',
            iron: '#363C45', shield: '#9E313B', clay: '#B66542', glow: '#FF7B1A'
        },
        imperial_crimson: {
            marble: '#EAE2D6', oak: '#633C22', bronze: '#B87638', brass: '#E8BD5E',
            iron: '#2F343D', shield: '#B02638', clay: '#A85838', glow: '#FF5E14'
        },
        verdigris_navy: {
            marble: '#D8DDD8', oak: '#6E4E34', bronze: '#5E8C7A', brass: '#D6AC56',
            iron: '#323A44', shield: '#2A5A78', clay: '#A56C4C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.byzantine_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.96 * S,
        plinthH: 0.22 * S,
        plinthD: 1.96 * S,
        deckW: 1.66 * S,
        deckH: 0.10 * S,
        deckD: 1.66 * S,
        slewBaseY: 0.30 * S,
        slewH: 0.36 * S,
        rSlewBase: 0.56 * S,
        rTurntable: 0.52 * S,
        turretY: 0.68 * S,
        trunnionLocalY: 0.50 * S,
        cradleHalfW: 0.24 * S,
        rBoiler: 0.25 * S,
        boilerH: 0.62 * S,
        boilerZ: -0.34 * S,
        barrelLen: barrelLength * S,
        rBarrelBase: 0.135 * S,
        rBarrelTip: 0.088 * S,
        recoilStroke: 0.12 * S,
        rGauge: 0.085 * S,
        rAmphora: 0.155 * S,
        muzzleZ: (barrelLength + 0.30) * S,
        hasShield,
        hasReserveAmphora
    });

    const matMarble = makeMat('mat_siphon_marble', 'stone_mineral', { color: pal.marble, roughness: 0.86, metalness: 0.02 });
    const matOak = makeMat('mat_siphon_oak', 'wood_natural', { color: pal.oak, roughness: 0.72, metalness: 0.03 });
    const matBronze = makeMat('mat_siphon_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal' });
    const matBronzeRotary = makeMat('mat_siphon_bronze_rot', 'metal_hardware', { color: pal.bronze, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y' });
    const matBrass = makeMat('mat_siphon_brass', 'secondary_trim', { color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
    const matIron = makeMat('mat_siphon_iron', 'metal_hardware', { color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82 });
    const matShield = makeMat('mat_siphon_shield', 'cloth_accent', { color: pal.shield, roughness: 0.48, metalness: 0.18, microKind: 'metal' });
    const matClay = makeMat('mat_siphon_clay', 'primary_surface', { color: pal.clay, roughness: 0.78, metalness: 0.02 });
    const matFlame = makeMat('mat_siphon_flame', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.byzantine_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_siphon_marble) matByName.mat_siphon_marble.color.set(p.marble);
        if (matByName.mat_siphon_oak) matByName.mat_siphon_oak.color.set(p.oak);
        if (matByName.mat_siphon_bronze) matByName.mat_siphon_bronze.color.set(p.bronze);
        if (matByName.mat_siphon_bronze_rot) matByName.mat_siphon_bronze_rot.color.set(p.bronze);
        if (matByName.mat_siphon_brass) matByName.mat_siphon_brass.color.set(p.brass);
        if (matByName.mat_siphon_iron) matByName.mat_siphon_iron.color.set(p.iron);
        if (matByName.mat_siphon_shield) matByName.mat_siphon_shield.color.set(p.shield);
        if (matByName.mat_siphon_clay) matByName.mat_siphon_clay.color.set(p.clay);
        if (matByName.mat_siphon_flame) {
            matByName.mat_siphon_flame.color.set(g);
            setDayEmissive(matByName.mat_siphon_flame, g, 0.35);
            setNightEmissive(matByName.mat_siphon_flame, g, 1.65);
        }
    });

    // ---- 1. Stepped Marble & Oak Naval Plinth (Static Base) ----
    const plinth = markNamedPart(makeMesh('siphon_marble_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4, 0.94), matMarble));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const oakDeck = markNamedPart(makeMesh('siphon_oak_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.5)), matOak));
    oakDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.012 * S, 0);
    animGroup.add(oakDeck);

    const cornerBoltGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.028 * S], [0.038 * S, 0.052 * S], [0, 0.052 * S]], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`siphon_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBoltGeo, matBrass);
            bolt.position.set(sx * (L.deckW * 0.42), L.plinthH + L.deckH - 0.015 * S, sz * (L.deckD * 0.42));
            animGroup.add(bolt);
        }
    }
    cornerBoltGeo.dispose();

    const slewPedestalGeo = makeLatheProfile([
        [0, 0], [L.rSlewBase, 0], [L.rSlewBase, 0.08 * S],
        [L.rSlewBase * 0.86, 0.14 * S], [L.rSlewBase * 0.80, L.slewH - 0.05 * S],
        [L.rSlewBase * 0.92, L.slewH - 0.03 * S], [L.rSlewBase * 0.92, L.slewH], [0, L.slewH]
    ], 18);
    const slewPedestal = markNamedPart(makeMesh('siphon_slew_pedestal', slewPedestalGeo, matIron));
    slewPedestal.position.set(0, L.slewBaseY, 0);
    animGroup.add(slewPedestal);
    slewPedestalGeo.dispose();

    const buttressGeo = makeRoundedBox(0.11 * S, 0.24 * S, 0.20 * S, 0.02 * S, 1, 2.5, 0.78);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rib = makeMesh(`siphon_base_buttress_${i + 1}`, buttressGeo, matBronze);
        rib.position.set(Math.sin(ang) * L.rSlewBase * 0.86, L.slewBaseY + 0.12 * S, Math.cos(ang) * L.rSlewBase * 0.86);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    buttressGeo.dispose();

    const frontPlaque = markNamedPart(makeMesh('siphon_front_plaque', makeRecessedPanel(0.46 * S, 0.20 * S, 0.08 * S, 0.032 * S, 0.03 * S, 0.01 * S), matBronze));
    frontPlaque.position.set(0, L.plinthH * 0.54, L.plinthD * 0.5 + 0.012 * S);
    animGroup.add(frontPlaque);

    const matMeander = makeCanvasDecal('mat_siphon_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A1D15';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#C8893A';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(28, 28, w - 56, h - 56);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.quadraticCurveTo(w * 0.62, h * 0.45, w * 0.57, h * 0.78);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.66, w * 0.43, h * 0.78);
        ctx2d.quadraticCurveTo(w * 0.38, h * 0.45, w * 0.5, h * 0.18);
        ctx2d.fill();
        ctx2d.fillStyle = '#F6DFA0';
        ctx2d.font = 'bold 40px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IGNIS', w * 0.22, h * 0.52, w * 0.28);
        ctx2d.fillText('GRAECUS', w * 0.78, h * 0.52, w * 0.28);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.22, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });
    mountSurfaceDecal('siphon_plaque_crest', frontPlaque, matMeander, [0.36 * S, 0.13 * S], { face: '+z', insideRecess: true, recessDepth: 0.03 * S, surfaceOffset: 0.005 * S, parent: animGroup });

    const rearIntakeGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.04 * S], [0.08 * S, 0.04 * S], [0.08 * S, 0.14 * S], [0, 0.14 * S]], 12);
    rearIntakeGeo.rotateX(-Math.PI * 0.5);
    const rearIntake = makeMesh('siphon_rear_intake_port', rearIntakeGeo, matIron);
    rearIntake.position.set(0, L.slewBaseY + 0.16 * S, -L.rSlewBase * 0.86);
    animGroup.add(rearIntake);
    rearIntakeGeo.dispose();

    // Static asymmetric deck prop (strictly below turretY - 0.08*S and clamped inside deck footprint)
    if (L.hasReserveAmphora) {
        const ampX = 0.58 * S;
        const ampZ = -0.54 * S;
        const deckTopY = L.plinthH + L.deckH - 0.015 * S;
        const cradle = makeMesh('siphon_amphora_cradle', makeRoundedBox(0.32 * S, 0.06 * S, 0.32 * S, 0.015 * S, 1, 2.5), matOak);
        cradle.position.set(ampX, deckTopY + 0.025 * S, ampZ);
        animGroup.add(cradle);

        const amphoraGeo = makeLatheProfile([
            [0, 0], [0.07 * S, 0], [0.14 * S, 0.10 * S], [L.rAmphora, 0.20 * S],
            [0.11 * S, 0.30 * S], [0.062 * S, 0.35 * S], [0.085 * S, 0.39 * S],
            [0.055 * S, 0.40 * S], [0, 0.40 * S]
        ], 14);
        const amphora = markNamedPart(makeMesh('siphon_naphtha_amphora', amphoraGeo, matClay));
        amphora.position.set(ampX, deckTopY + 0.04 * S, ampZ);
        animGroup.add(amphora);
        amphoraGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hGeo = makeTaperedTube([
                [sgn * 0.06 * S, 0.36 * S, 0],
                [sgn * 0.14 * S, 0.33 * S, 0],
                [sgn * 0.13 * S, 0.24 * S, 0]
            ], 0.016 * S, 8, 6);
            const handle = makeMesh(`siphon_amphora_handle_${sgn > 0 ? 'l' : 'r'}`, hGeo, matClay);
            handle.position.set(ampX, deckTopY + 0.04 * S, ampZ);
            animGroup.add(handle);
            hGeo.dispose();
        }

        const waxSeal = makeMesh('siphon_amphora_seal', makeRoundedBox(0.09 * S, 0.045 * S, 0.09 * S, 0.016 * S, 1, 2.3), matShield);
        waxSeal.position.set(ampX, deckTopY + 0.45 * S, ampZ);
        animGroup.add(waxSeal);
    }

    const cleatBase = makeMesh('siphon_deck_valve_box', makeRoundedBox(0.24 * S, 0.14 * S, 0.22 * S, 0.022 * S, 1, 2.5), matIron);
    cleatBase.position.set(-0.60 * S, L.plinthH + L.deckH + 0.055 * S, 0.56 * S);
    animGroup.add(cleatBase);
    const cleatCap = makeMesh('siphon_deck_valve_cap', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.03 * S], [0.04 * S, 0.06 * S], [0, 0.06 * S]], 10), matBrass);
    cleatCap.position.set(-0.60 * S, L.plinthH + L.deckH + 0.12 * S, 0.56 * S);
    animGroup.add(cleatCap);

    // ---- 2. Rotating Swivel Turret (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rTurntable * 1.05, L.rTurntable * 0.90, 0.46), 0.07 * S, 0.01 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = makeMesh('siphon_slew_gear_ring', cogGeo, matBronzeRotary);
    slewGear.position.set(0, -0.02 * S, 0);
    turretYaw.add(slewGear);
    cogGeo.dispose();

    const turntableGeo = makeLatheProfile([
        [0, 0], [L.rTurntable, 0], [L.rTurntable, 0.09 * S],
        [L.rTurntable * 0.92, 0.12 * S], [0, 0.12 * S]
    ], 18);
    const turntable = markNamedPart(makeMesh('siphon_turntable', turntableGeo, matBronzeRotary));
    turntable.position.set(0, 0.02 * S, 0);
    turretYaw.add(turntable);
    turntableGeo.dispose();

    const carriagePlate = makeMesh('siphon_carriage_bed', makeRoundedBox(0.68 * S, 0.08 * S, 0.98 * S, 0.022 * S, 2, 2.5), matOak);
    carriagePlate.position.set(0, 0.14 * S, -0.06 * S);
    turretYaw.add(carriagePlate);

    // Twin Bronze Trunnion Cheeks
    const cheekPts = [
        [-0.26 * S, 0], [0.24 * S, 0], [0.18 * S, 0.24 * S],
        [0.14 * S, L.trunnionLocalY - 0.04 * S], [0.06 * S, L.trunnionLocalY + 0.04 * S],
        [-0.08 * S, L.trunnionLocalY + 0.04 * S], [-0.18 * S, 0.26 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.075 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    const trunCapGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.032 * S], [0.05 * S, 0.052 * S], [0, 0.052 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`siphon_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBronze));
        cheek.position.set(sgn * (L.cradleHalfW + 0.04 * S), 0.14 * S, 0.08 * S);
        turretYaw.add(cheek);

        const cap = makeMesh(`siphon_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, trunCapGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.cradleHalfW + 0.072 * S), L.trunnionLocalY, 0.08 * S);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    trunCapGeo.dispose();

    // Pressurized Copper-Bronze Naphtha Boiler & Firebox (Rear of Turret)
    const firebox = markNamedPart(makeMesh('siphon_firebox', makeRecessedPanel(0.46 * S, 0.24 * S, 0.44 * S, 0.055 * S, 0.08 * S, 0.015 * S, { upAxis: '-z' }), matIron));
    firebox.position.set(0, 0.28 * S, L.boilerZ);
    turretYaw.add(firebox);

    const emberCore = makeMesh('siphon_firebox_embers', makeRoundedBox(0.32 * S, 0.12 * S, 0.32 * S, 0.02 * S, 1, 2.3), matFlame, false);
    emberCore.position.set(0, 0.27 * S, L.boilerZ - 0.05 * S);
    turretYaw.add(emberCore);

    const boilerGeo = makeLatheProfile([
        [0, 0], [L.rBoiler * 0.88, 0], [L.rBoiler, 0.06 * S],
        [L.rBoiler, L.boilerH - 0.14 * S], [L.rBoiler * 0.86, L.boilerH - 0.05 * S],
        [L.rBoiler * 0.44, L.boilerH], [0.07 * S, L.boilerH + 0.05 * S], [0, L.boilerH + 0.06 * S]
    ], 18);
    const boilerTank = markNamedPart(makeMesh('siphon_boiler_tank', boilerGeo, matBronze));
    boilerTank.position.set(0, 0.38 * S, L.boilerZ);
    turretYaw.add(boilerTank);
    boilerGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, 0], [L.rBoiler + 0.022 * S, 0], [L.rBoiler + 0.022 * S, 0.048 * S], [0, 0.048 * S]
    ], 18);
    for (const [bi, by] of [[1, 0.50 * S], [2, 0.72 * S]]) {
        const band = makeMesh(`siphon_boiler_band_${bi}`, bandGeo, matBrass);
        band.position.set(0, by, L.boilerZ);
        turretYaw.add(band);
    }
    bandGeo.dispose();

    const domeCap = makeMesh('siphon_boiler_vent_cap', makeLatheProfile([[0, 0], [0.08 * S, 0], [0.065 * S, 0.08 * S], [0.09 * S, 0.10 * S], [0, 0.12 * S]], 12), matBrass);
    domeCap.position.set(0, 0.38 * S + L.boilerH + 0.03 * S, L.boilerZ);
    turretYaw.add(domeCap);

    // Copper Feed Pipes bridging Boiler to Breech Manifold
    for (const sgn of [-1, 1]) {
        const pipeGeo = makeTaperedTube([
            [sgn * 0.14 * S, 0.84 * S, L.boilerZ + 0.12 * S],
            [sgn * 0.18 * S, 0.74 * S, -0.08 * S],
            [sgn * 0.12 * S, L.trunnionLocalY + 0.02 * S, 0.04 * S]
        ], 0.026 * S, 10, 8);
        turretYaw.add(makeMesh(`siphon_feed_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matBrass));
        pipeGeo.dispose();
    }

    // Asymmetric Pressure Gauge on Right Side of Boiler (-X)
    const gaugeGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [L.rGauge * 0.88, 0.065 * S], [0, 0.065 * S]], 16);
    gaugeGeo.rotateZ(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('siphon_pressure_gauge_body', gaugeGeo, matBrass));
    gaugeHousing.position.set(-L.rBoiler + 0.01 * S, 0.64 * S, L.boilerZ + 0.02 * S);
    turretYaw.add(gaugeHousing);
    gaugeGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_siphon_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5ECD8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3A2A1C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.18); ctx2d.stroke();
        ctx2d.strokeStyle = '#1E1A16';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#C48A3F';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.90, nightUseAccent: true });
    mountSurfaceDecal('siphon_pressure_gauge_face', gaugeHousing, matGaugeDial, [L.rGauge * 1.56, L.rGauge * 1.56], { face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYaw });

    // Asymmetric Hand-Pump Bellows Lever on Left Side of Boiler (+X)
    const pumpPivot = markNamedPart(mountPivotAtLocal('pump_pivot', turretYaw, [L.rBoiler + 0.04 * S, 0.54 * S, L.boilerZ], {
        role: 'pump_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    const pumpBoss = makeMesh('siphon_pump_boss', makeRoundedBox(0.10 * S, 0.12 * S, 0.12 * S, 0.02 * S, 1, 2.5), matIron);
    pumpPivot.add(pumpBoss);
    makeStrutBetween('siphon_pump_arm', [0.03 * S, 0, 0], [0.07 * S, 0.36 * S, -0.10 * S], 0.022 * S, matIron, { parent: pumpPivot, embed: 0.02 * S });
    const pumpGrip = makeMesh('siphon_pump_handle', makeRoundedBox(0.16 * S, 0.05 * S, 0.05 * S, 0.018 * S, 1, 2.4), matOak);
    pumpGrip.position.set(0.10 * S, 0.37 * S, -0.10 * S);
    pumpPivot.add(pumpGrip);

    // ---- 3. Elevating Barrel & Dragon-Head Nozzle (barrel_pitch_pivot -> recoil_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0.08 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-32, 10] }
    }));

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Oak & Bronze Breech Receiver (fits cleanly inside twin trunnion cheeks)
    const breech = markNamedPart(makeMesh('siphon_breech_block', bakeConvexEdgeHighlight(makeRoundedBox(L.cradleHalfW * 1.78, 0.32 * S, 0.48 * S, 0.045 * S, 2, 2.45)), matOak));
    breech.position.set(0, 0, 0.02 * S);
    recoilPivot.add(breech);

    const breechCollar = makeMesh('siphon_breech_collar', makeRoundedBox(L.cradleHalfW * 1.88, 0.35 * S, 0.14 * S, 0.03 * S, 2, 2.5), matBronze);
    breechCollar.position.set(0, 0, 0.22 * S);
    recoilPivot.add(breechCollar);

    // Tapered Bronze Siphon Barrel
    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrelBase, 0], [L.rBarrelBase, 0.14 * S],
        [L.rBarrelBase * 0.88, L.barrelLen * 0.45],
        [L.rBarrelTip * 1.06, L.barrelLen * 0.86],
        [L.rBarrelTip, L.barrelLen], [0, L.barrelLen]
    ], 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('siphon_bronze_barrel', barrelGeo, matBronze));
    barrelMesh.position.set(0, 0, 0.22 * S);
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    for (let r = 0; r < 3; r++) {
        const frac = 0.24 + r * 0.28;
        const rRing = (L.rBarrelBase * (1 - frac) + L.rBarrelTip * frac) + 0.028 * S;
        const ringGeo = makeLatheProfile([[0, 0], [rRing, 0], [rRing, 0.055 * S], [0, 0.055 * S]], 16);
        ringGeo.rotateX(Math.PI * 0.5);
        const ring = makeMesh(`siphon_barrel_band_${r + 1}`, ringGeo, matBrass);
        ring.position.set(0, 0, 0.22 * S + L.barrelLen * frac);
        recoilPivot.add(ring);
        ringGeo.dispose();
    }

    // Iconic Sculpted Bronze Dragon-Head Muzzle
    const headZ = 0.22 * S + L.barrelLen - 0.04 * S;
    const maneGeo = makeLatheProfile([
        [0, 0], [L.rBarrelTip * 1.55, 0], [L.rBarrelTip * 1.72, 0.05 * S],
        [L.rBarrelTip * 1.38, 0.12 * S], [0, 0.12 * S]
    ], 14);
    maneGeo.rotateX(Math.PI * 0.5);
    const dragonMane = markNamedPart(makeMesh('siphon_dragon_mane', maneGeo, matBrass));
    dragonMane.position.set(0, 0, headZ - 0.03 * S);
    recoilPivot.add(dragonMane);
    maneGeo.dispose();

    const snoutTop = markNamedPart(makeMesh('siphon_dragon_snout', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.15 * S, 0.30 * S, 0.04 * S, 2, 2.35, 0.80)), matBronze));
    snoutTop.position.set(0, 0.055 * S, headZ + 0.14 * S);
    recoilPivot.add(snoutTop);

    const lowerJaw = makeMesh('siphon_dragon_jaw', makeRoundedBox(0.20 * S, 0.08 * S, 0.24 * S, 0.025 * S, 2, 2.4, 0.82), matBronze);
    lowerJaw.position.set(0, -0.075 * S, headZ + 0.12 * S);
    lowerJaw.rotation.x = 0.16;
    recoilPivot.add(lowerJaw);

    for (const sgn of [-1, 1]) {
        const hornGeo = makeTaperedTube([
            [sgn * 0.075 * S, 0.10 * S, headZ + 0.05 * S],
            [sgn * 0.14 * S, 0.19 * S, headZ - 0.04 * S],
            [sgn * 0.17 * S, 0.24 * S, headZ - 0.15 * S]
        ], [0.032 * S, 0.020 * S, 0.008 * S], 8, 6);
        recoilPivot.add(makeMesh(`siphon_dragon_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matBrass));
        hornGeo.dispose();

        const eye = makeMesh(`siphon_dragon_eye_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.035 * S, 0.032 * S, 0.042 * S, 0.012 * S, 1, 2.3), matFlame, false);
        eye.position.set(sgn * 0.115 * S, 0.078 * S, headZ + 0.11 * S);
        recoilPivot.add(eye);
    }

    const throatCore = makeMesh('siphon_pilot_throat', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.060 * S, 0.09 * S], [0, 0.09 * S]], 12), matFlame, false);
    throatCore.rotation.x = Math.PI * 0.5;
    throatCore.position.set(0, -0.005 * S, headZ + 0.16 * S);
    recoilPivot.add(throatCore);

    // Underslung Pilot Ignition Torch Bracket
    makeStrutBetween('siphon_torch_bracket', [0, -0.09 * S, headZ + 0.08 * S], [0, -0.17 * S, headZ + 0.25 * S], 0.016 * S, matIron, { parent: recoilPivot, embed: 0.018 * S });
    const torchCup = makeMesh('siphon_pilot_cup', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.055 * S, 0.06 * S], [0, 0.06 * S]], 10), matIron);
    torchCup.position.set(0, -0.19 * S, headZ + 0.25 * S);
    recoilPivot.add(torchCup);
    const pilotEmber = makeMesh('siphon_pilot_ember', makeRoundedBox(0.056 * S, 0.072 * S, 0.056 * S, 0.022 * S, 1, 2.2), matFlame, false);
    pilotEmber.position.set(0, -0.11 * S, headZ + 0.25 * S);
    recoilPivot.add(pilotEmber);

    // Rear Gunner Aiming Tiller Handle (Back-3/4 Focal Detail)
    makeStrutBetween('siphon_tiller_shaft', [0, 0.02 * S, -0.20 * S], [0, 0.08 * S, -0.44 * S], 0.026 * S, matIron, { parent: recoilPivot, embed: 0.03 * S });
    const tillerBar = markNamedPart(makeMesh('siphon_tiller_handle', makeRoundedBox(0.36 * S, 0.052 * S, 0.052 * S, 0.02 * S, 1, 2.4), matOak));
    tillerBar.position.set(0, 0.09 * S, -0.45 * S);
    recoilPivot.add(tillerBar);

    // Optional Byzantine Gunner Heat-Shield (Structure Knob)
    if (L.hasShield) {
        const shieldGeo = makeCurvedPatch(0.84 * S, 0.64 * S, 0.045 * S, 0.65, 0.14, { segX: 12, segY: 8, oval: 0.22 });
        const shieldPlate = markNamedPart(makeMesh('siphon_gun_shield', shieldGeo, matShield));
        shieldPlate.position.set(0, 0.08 * S, 0.34 * S);
        barrelPitch.add(shieldPlate);
        shieldGeo.dispose();

        const rimGeo = makeCurvedPatch(0.88 * S, 0.075 * S, 0.058 * S, 0.65, 0.0, { segX: 12, segY: 2 });
        for (const [ri, ry] of [[1, 0.36 * S], [2, -0.20 * S]]) {
            const rim = makeMesh(`siphon_shield_rim_${ri}`, rimGeo, matBrass);
            rim.position.set(0, ry, 0.345 * S);
            barrelPitch.add(rim);
        }
        rimGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`siphon_shield_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.22 * S, -0.02 * S, 0.10 * S], [sgn * 0.30 * S, 0.08 * S, 0.32 * S], 0.022 * S, matIron, { parent: barrelPitch, embed: 0.025 * S });
        }

        const matShieldCrest = makeCanvasDecal('mat_siphon_shield_crest', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = 18;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
            for (let k = 0; k < 12; k++) {
                const a = (k / 12) * Math.PI * 2;
                ctx2d.beginPath();
                ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.22, h * 0.5 + Math.sin(a) * h * 0.22);
                ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = '#F2C964';
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.16, 0, Math.PI * 2); ctx2d.fill();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
        for (const sgn of [-1, 1]) {
            mountSurfaceDecal(`siphon_shield_emblem_${sgn > 0 ? 'l' : 'r'}`, shieldPlate, matShieldCrest, [0.22 * S, 0.22 * S], {
                face: '+z', shape: 'circle', offsetUV: [sgn * 0.25 * S, 0.02 * S],
                surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: barrelPitch
            });
        }
    }

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_breath'] });
    addSocket('port_a', animGroup, [0, L.slewBaseY + 0.16 * S, -L.rSlewBase * 0.98], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinth, oakDeck, slewPedestal], { name: 'col_siphon_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turntable, boilerTank, firebox], { name: 'col_siphon_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([breech, barrelMesh, snoutTop], { name: 'col_siphon_barrel', type: 'capsule', axis: 'z', parentNode: recoilPivot, layer: 'mechanism' });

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