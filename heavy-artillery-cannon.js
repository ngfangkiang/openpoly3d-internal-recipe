// Asset: heavy_artillery_cannon | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized heavy field artillery cannon on a cruciform outrigger emplacement with 360° slew ring,
// elevating trunnion cradle, telescoping elevation piston, recoiling stepped barrel, optional blast shield & ammo rack.

export const meta = {
    id: 'heavy_artillery_cannon',
    name: 'Heavy Artillery Cannon',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['turret_aim', 'artillery_fire', 'recoil_slide'],
    sceneTags: ['artillery', 'cannon', 'howitzer', 'military', 'turret', 'machinery', 'heavy_weapon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_grey', 'iron_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.35, step: 0.05 },
        hasGunShield: { type: 'boolean', group: 'structure', default: true },
        hasAmmoCrate: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Tactical Howitzer', values: { colorway: 'olive_drab', accentColor: '', barrelLength: 1.0, hasGunShield: true, hasAmmoCrate: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Desert Mortar', values: { colorway: 'desert_sand', accentColor: '', barrelLength: 0.8, hasGunShield: false, hasAmmoCrate: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Siege Long-Tom', values: { colorway: 'iron_brass', accentColor: '', barrelLength: 1.35, hasGunShield: true, hasAmmoCrate: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Arctic Night Battery', values: { colorway: 'arctic_grey', accentColor: '#00E5FF', barrelLength: 1.1, hasGunShield: true, hasAmmoCrate: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Carriage Field Gun', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', barrelLength: 1.25, hasGunShield: false, hasAmmoCrate: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'mobile_radar_dish', 'sandbag_emplacement', 'armored_command_bunker'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_grey', 'iron_brass'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.8, 1.35, 1.0);
    const hasGunShield = options.hasGunShield !== undefined ? Boolean(options.hasGunShield) : true;
    const hasAmmoCrate = options.hasAmmoCrate !== undefined ? Boolean(options.hasAmmoCrate) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasGunShield, hasAmmoCrate, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#4B5B42', frame: '#343A3F', steel: '#9AA6B2', brass: '#D4A24C', pad: '#262A30', wood: '#8C6239', glow: '#FF9E2C', stencil: '#E6DEC8' },
        desert_sand: { armor: '#B89B72', frame: '#4A433B', steel: '#A8B0B8', brass: '#D9A74A', pad: '#2C2824', wood: '#9C6B3F', glow: '#FF9E2C', stencil: '#3A3228' },
        arctic_grey: { armor: '#9DA9B4', frame: '#3A434E', steel: '#C2CDD8', brass: '#C8A458', pad: '#242930', wood: '#7A5B40', glow: '#00E5FF', stencil: '#1E2630' },
        iron_brass: { armor: '#3E4550', frame: '#292E36', steel: '#B4C0CC', brass: '#DFA94B', pad: '#1F2329', wood: '#6E4726', glow: '#FF5E3A', stencil: '#E8D5A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bLen = 1.48 * barrelLength * S;
    const breechLen = 0.44 * S;
    const muzzleLen = 0.28 * S;
    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.4,
        baseH: 0.24 * S,
        rBase: 0.62 * S,
        slewY: 0.34 * S,
        rSlew: 0.56 * S,
        deckH: 0.11 * S,
        rDeck: 0.54 * S,
        outReach: 1.12 * S,
        cheekX: 0.29 * S,
        trunnionRelY: 0.56 * S,
        bLen,
        breechLen,
        muzzleLen,
        barrelTipZ: bLen,
        muzzleSocketZ: bLen + muzzleLen + 0.04 * S,
        rBarrelBase: 0.125 * S,
        rBarrelTip: 0.082 * S,
        rHandwheel: 0.15 * S,
        rRecuperator: 0.056 * S,
        rShell: 0.042 * S,
        recoilStroke: 0.26 * S,
        hasGunShield,
        hasAmmoCrate
    });

    const matArmor = makeMat('mat_arty_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.56, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_arty_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.52, metalness: 0.44, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matSteel = makeMat('mat_arty_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_arty_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSlewGear = makeMat('mat_arty_slew_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matWheelBrass = makeMat('mat_arty_handwheel', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matPad = makeMat('mat_arty_pad', 'stone_mineral', {
        color: pal.pad, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    const matWood = makeMat('mat_arty_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matGlass = makeMat('mat_arty_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.78, depthWrite: false
    });
    const matGlow = makeMat('mat_arty_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arty_armor) matByName.mat_arty_armor.color.set(p.armor);
        if (matByName.mat_arty_frame) matByName.mat_arty_frame.color.set(p.frame);
        if (matByName.mat_arty_steel) matByName.mat_arty_steel.color.set(p.steel);
        if (matByName.mat_arty_brass) matByName.mat_arty_brass.color.set(p.brass);
        if (matByName.mat_arty_slew_gear) matByName.mat_arty_slew_gear.color.set(p.brass);
        if (matByName.mat_arty_handwheel) matByName.mat_arty_handwheel.color.set(p.brass);
        if (matByName.mat_arty_pad) matByName.mat_arty_pad.color.set(p.pad);
        if (matByName.mat_arty_wood) matByName.mat_arty_wood.color.set(p.wood);
        if (matByName.mat_arty_glow) {
            matByName.mat_arty_glow.color.set(g);
            setDayEmissive(matByName.mat_arty_glow, g, 0.28);
            setNightEmissive(matByName.mat_arty_glow, g, 1.55);
        }
    });

    // ---- 1. Static Cruciform Outrigger Emplacement & Slew Ring ----
    const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, 0.08 * S], [L.rBase * 0.90, 0.14 * S],
        [L.rBase * 0.86, L.baseH], [L.rSlew * 0.92, L.baseH + 0.05 * S], [0, L.baseH + 0.05 * S]
    ], 16));
    const basePlinth = markNamedPart(makeMesh('arty_base_plinth', basePlinthGeo, matFrame));
    animGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const slewCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(24, L.rSlew, L.rSlew * 0.88, 0.48), 0.065 * S, 0.010 * S, { axis: 'y', bevelSegments: 2 }
    ));
    const slewRing = markNamedPart(makeMesh('arty_slew_ring', slewCogGeo, matSlewGear));
    slewRing.position.set(0, L.baseH + 0.068 * S, 0);
    animGroup.add(slewRing);
    slewCogGeo.dispose();

    const padGeo = makeRoundedBox(0.30 * S, 0.075 * S, 0.30 * S, 0.020 * S, 2, L.smooth);
    const padCapGeo = makeRoundedBox(0.22 * S, 0.065 * S, 0.22 * S, 0.016 * S, 2, L.smooth);
    const spikeBoltGeo = makeRoundedBox(0.055 * S, 0.045 * S, 0.055 * S, 0.010 * S, 1, 2.5);
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < 4; i++) {
        const ang = legAngles[i];
        const cx = Math.cos(ang);
        const sz = Math.sin(ang);
        const fx = cx * L.outReach;
        const fz = sz * L.outReach;

        const legBeam = makeStrutBetween(
            `arty_outrigger_arm_${i + 1}`,
            [cx * L.rBase * 0.68, 0.16 * S, sz * L.rBase * 0.68],
            [fx, 0.095 * S, fz],
            [0.078 * S, 0.062 * S],
            matArmor,
            { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
        );
        legBeam.castShadow = true;

        const pad = makeMesh(`arty_spade_pad_${i + 1}`, padGeo, matPad);
        pad.position.set(fx, 0.0375 * S, fz);
        pad.rotation.y = -ang;
        animGroup.add(pad);

        const padCap = makeMesh(`arty_spade_cap_${i + 1}`, padCapGeo, matFrame);
        padCap.position.set(fx, 0.095 * S, fz);
        padCap.rotation.y = -ang;
        animGroup.add(padCap);

        const bolt = makeMesh(`arty_spade_bolt_${i + 1}`, spikeBoltGeo, matBrass);
        bolt.position.set(fx, 0.14 * S, fz);
        animGroup.add(bolt);
    }
    padGeo.dispose();
    padCapGeo.dispose();
    spikeBoltGeo.dispose();

    // Optional low-profile ammo crate & brass shells strictly below slewY (zero TURRET_SWEEP_CLIP)
    if (L.hasAmmoCrate) {
        const crateX = -0.82 * S;
        const crateZ = -0.22 * S;
        const crateBody = markNamedPart(makeMesh('arty_ammo_crate', makeRoundedBox(0.36 * S, 0.21 * S, 0.28 * S, 0.018 * S, 2, L.smooth), matWood));
        crateBody.position.set(crateX, 0.105 * S, crateZ);
        crateBody.rotation.y = 0.22;
        animGroup.add(crateBody);

        const crateStrapGeo = makeRoundedBox(0.376 * S, 0.028 * S, 0.296 * S, 0.006 * S, 1, 2.5);
        const crateStrap = makeMesh('arty_ammo_crate_strap', crateStrapGeo, matFrame);
        crateStrap.position.set(crateX, 0.165 * S, crateZ);
        crateStrap.rotation.y = 0.22;
        animGroup.add(crateStrap);
        crateStrapGeo.dispose();

        const shellGeo = makeLatheProfile([
            [0, 0], [L.rShell * 1.08, 0], [L.rShell * 1.08, 0.025 * S], [L.rShell, 0.03 * S],
            [L.rShell, 0.20 * S], [L.rShell * 0.72, 0.27 * S], [0, 0.31 * S]
        ], 12);
        const shellOffsets = [[-0.085 * S, 0.20 * S], [0.02 * S, 0.21 * S], [0.095 * S, 0.14 * S]];
        for (let k = 0; k < shellOffsets.length; k++) {
            const sh = makeMesh(`arty_brass_shell_${k + 1}`, shellGeo, matBrass);
            sh.position.set(crateX + shellOffsets[k][0], 0, crateZ + shellOffsets[k][1]);
            animGroup.add(sh);
        }
        shellGeo.dispose();
    }

    // ---- 2. 360° Turret Yaw Carriage (`turret_yaw_pivot`) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck, L.deckH * 0.72], [L.rDeck * 0.92, L.deckH], [0, L.deckH]
    ], 16));
    const turretDeck = markNamedPart(makeMesh('arty_turret_deck', deckGeo, matArmor));
    turretYawPivot.add(turretDeck);
    deckGeo.dispose();

    // Rear gunner footplate & safety rail for back_34 polish
    const footplate = makeMesh('arty_rear_footplate', makeRoundedBox(0.64 * S, 0.055 * S, 0.30 * S, 0.014 * S, 2, L.smooth), matFrame);
    footplate.position.set(0, 0.055 * S, -0.50 * S);
    turretYawPivot.add(footplate);

    const railPostGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.26 * S], [0, 0.26 * S]], 8);
    for (const sgn of [-1, 1]) {
        const post = makeMesh(`arty_rear_rail_post_${sgn > 0 ? 'l' : 'r'}`, railPostGeo, matFrame);
        post.position.set(sgn * 0.27 * S, 0.07 * S, -0.60 * S);
        turretYawPivot.add(post);
    }
    railPostGeo.dispose();
    const rearRail = makeStrutBetween('arty_rear_guard_rail', [-0.27 * S, 0.31 * S, -0.60 * S], [0.27 * S, 0.31 * S, -0.60 * S], 0.018 * S, matSteel, { embed: 0.015 * S, radialSeg: 8, parent: turretYawPivot });
    rearRail.castShadow = true;

    // Twin sculpted cheek trunnion walls
    const cheekPts = [
        [-0.40 * S, 0.06 * S], [0.38 * S, 0.06 * S], [0.32 * S, 0.36 * S],
        [0.14 * S, L.trunnionRelY + 0.10 * S], [-0.16 * S, L.trunnionRelY + 0.10 * S], [-0.36 * S, 0.30 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.11 * S, 0.018 * S, { axis: 'x', bevelSegments: 2 }));
    const trunnionCapGeo = makeLatheProfile([[0, -0.05 * S], [0.095 * S, -0.05 * S], [0.095 * S, 0.045 * S], [0.065 * S, 0.065 * S], [0, 0.065 * S]], 12);
    trunnionCapGeo.rotateZ(-Math.PI * 0.5);
    const cheekBoltGeo = makeRoundedBox(0.032 * S, 0.042 * S, 0.042 * S, 0.008 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`arty_trunnion_cheek_${tag}`, cheekGeo, matArmor));
        cheek.position.set(sgn * L.cheekX, 0, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`arty_trunnion_cap_${tag}`, trunnionCapGeo, matBrass);
        cap.position.set(sgn * (L.cheekX + 0.04 * S), L.trunnionRelY, 0);
        if (sgn < 0) cap.rotation.y = Math.PI;
        turretYawPivot.add(cap);

        for (const bz of [-0.20 * S, 0.20 * S]) {
            const cBolt = makeMesh(`arty_cheek_bolt_${tag}_${bz > 0 ? 'f' : 'b'}`, cheekBoltGeo, matBrass);
            cBolt.position.set(sgn * (L.cheekX + 0.058 * S), 0.24 * S, bz);
            turretYawPivot.add(cBolt);
        }
    }
    cheekGeo.dispose();
    trunnionCapGeo.dispose();
    cheekBoltGeo.dispose();

    // Left-side rotary elevation handwheel (`rotor_pivot`)
    const handwheelPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [L.cheekX + 0.115 * S, 0.34 * S, -0.06 * S], {
        role: 'elevation_handwheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const hwRimGeo = new THREE.TorusGeometry(L.rHandwheel, 0.020 * S, 8, 18);
    hwRimGeo.rotateY(Math.PI * 0.5);
    handwheelPivot.add(makeMesh('arty_handwheel_rim', hwRimGeo, matWheelBrass));
    hwRimGeo.dispose();
    const hwSpokeGeo = makeRoundedBox(0.020 * S, L.rHandwheel * 1.9, 0.022 * S, 0.005 * S, 1, 2.5);
    const hwSpoke1 = makeMesh('arty_handwheel_spoke_1', hwSpokeGeo, matFrame);
    const hwSpoke2 = makeMesh('arty_handwheel_spoke_2', hwSpokeGeo, matFrame);
    hwSpoke2.rotation.x = Math.PI * 0.5;
    handwheelPivot.add(hwSpoke1, hwSpoke2);
    hwSpokeGeo.dispose();
    const hwHubGeo = makeLatheProfile([[0, -0.065 * S], [0.042 * S, -0.065 * S], [0.042 * S, 0.045 * S], [0, 0.045 * S]], 10);
    hwHubGeo.rotateZ(-Math.PI * 0.5);
    handwheelPivot.add(makeMesh('arty_handwheel_hub', hwHubGeo, matSteel));
    hwHubGeo.dispose();

    // Right-side asymmetric tactical rangefinder / optic pod (Hero Asymmetry)
    const opticHousing = markNamedPart(makeMesh('arty_rangefinder_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.26 * S, 0.022 * S, 2, L.smooth)), matFrame));
    opticHousing.position.set(-L.cheekX - 0.10 * S, L.trunnionRelY + 0.04 * S, 0.06 * S);
    turretYawPivot.add(opticHousing);

    const opticLensGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.03 * S], [0.038 * S, 0.04 * S], [0, 0.04 * S]], 12);
    opticLensGeo.rotateX(Math.PI * 0.5);
    const opticLens = makeMesh('arty_optic_lens', opticLensGeo, matGlass, false);
    opticLens.position.set(-L.cheekX - 0.10 * S, L.trunnionRelY + 0.04 * S, 0.185 * S);
    turretYawPivot.add(opticLens);
    opticLensGeo.dispose();

    const opticLed = makeMesh('arty_optic_led', makeRoundedBox(0.046 * S, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.5), matGlow, false);
    opticLed.position.set(-L.cheekX - 0.10 * S, L.trunnionRelY + 0.13 * S, 0.08 * S);
    turretYawPivot.add(opticLed);

    // Optional Armored Gun Shield with central barrel slot & tactical stencil decal
    if (L.hasGunShield) {
        const shieldWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.72 * S, 0.055 * S, 0.016 * S, 2, L.smooth));
        const shieldFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.68 * S, 0.050 * S, 0.014 * S, 2, L.smooth));
        let leftShieldMesh = null;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wing = markNamedPart(makeMesh(`arty_shield_panel_${tag}`, shieldWingGeo, matArmor));
            wing.position.set(sgn * 0.36 * S, 0.44 * S, 0.36 * S);
            wing.rotation.x = -0.22;
            turretYawPivot.add(wing);
            if (sgn > 0) leftShieldMesh = wing;

            const flap = makeMesh(`arty_shield_flap_${tag}`, shieldFlapGeo, matArmor);
            flap.position.set(sgn * 0.62 * S, 0.43 * S, 0.25 * S);
            flap.rotation.y = -sgn * 0.58;
            flap.rotation.x = -0.18;
            turretYawPivot.add(flap);

            makeStrutBetween(
                `arty_shield_brace_${tag}`,
                [sgn * L.cheekX, 0.26 * S, 0.22 * S],
                [sgn * 0.36 * S, 0.34 * S, 0.34 * S],
                0.026 * S,
                matFrame,
                { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot }
            );
        }
        shieldWingGeo.dispose();
        shieldFlapGeo.dispose();

        const shieldApron = makeMesh('arty_shield_lower_apron', makeRoundedBox(0.38 * S, 0.22 * S, 0.050 * S, 0.012 * S, 2, L.smooth), matFrame);
        shieldApron.position.set(0, 0.21 * S, 0.40 * S);
        shieldApron.rotation.x = -0.22;
        turretYawPivot.add(shieldApron);

        if (leftShieldMesh) {
            const matStencil = makeCanvasDecal('mat_arty_shield_stencil', (ctx2d, w, h) => {
                ctx2d.clearRect(0, 0, w, h);
                ctx2d.strokeStyle = pal.stencil;
                ctx2d.lineWidth = 10;
                ctx2d.strokeRect(26, 26, w - 52, h - 52);
                ctx2d.fillStyle = pal.stencil;
                ctx2d.font = 'bold 92px monospace';
                ctx2d.textAlign = 'center';
                ctx2d.textBaseline = 'middle';
                ctx2d.fillText('B-04', w * 0.5, h * 0.42, w - 76);
                ctx2d.fillStyle = glowHex;
                ctx2d.fillRect(58, h * 0.68, w - 116, 18);
                ctx2d.fillStyle = pal.stencil;
                ctx2d.font = 'bold 34px monospace';
                ctx2d.fillText('155MM', w * 0.5, h * 0.82, w - 76);
            }, { width: 256, height: 256, roughness: 0.55, metalness: 0.08 });
            mountSurfaceDecal('arty_shield_decal', leftShieldMesh, matStencil, [0.26 * S, 0.26 * S], {
                face: '+z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.005 * S, parent: turretYawPivot
            });
        }
    }

    // ---- 3. Elevating Barrel Cradle (`barrel_pitch_pivot`) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionRelY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-42, 6] }
    }));

    const cradleBody = markNamedPart(makeMesh('arty_recoil_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.22 * S, 0.78 * S, 0.028 * S, 2, L.smooth)), matFrame));
    cradleBody.position.set(0, -0.04 * S, 0.16 * S);
    barrelPitchPivot.add(cradleBody);

    // Twin hydro-pneumatic recuperator cylinders under the cradle
    const recupGeo = makeLatheProfile([
        [0, 0], [L.rRecuperator * 1.12, 0], [L.rRecuperator * 1.12, 0.05 * S],
        [L.rRecuperator, 0.06 * S], [L.rRecuperator, 0.82 * S],
        [L.rRecuperator * 1.12, 0.84 * S], [L.rRecuperator * 1.12, 0.90 * S], [0, 0.90 * S]
    ], 12);
    recupGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const recup = makeMesh(`arty_recuperator_${sgn > 0 ? 'l' : 'r'}`, recupGeo, matSteel);
        recup.position.set(sgn * 0.105 * S, -0.145 * S, -0.14 * S);
        barrelPitchPivot.add(recup);
    }
    recupGeo.dispose();

    // Articulated telescoping elevation hydraulic piston (`look_at_pair`)
    buildTelescopingPiston(
        'arty_elev_piston',
        turretYawPivot, [0, 0.10 * S, 0.14 * S],
        barrelPitchPivot, [0, -0.14 * S, 0.24 * S],
        [0.036 * S, 0.022 * S],
        { cylinder: matFrame, rod: matSteel },
        { embed: 0.02 * S, maxStrokeRatio: 0.85 }
    );

    // ---- 4. Recoiling Stepped Cannon Barrel & Breech (`recoil_pivot`) ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], slideAxis: [0, 0, 1],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const b1 = L.bLen * 0.34;
    const b2 = L.bLen * 0.52;
    const b3 = L.bLen * 0.68;
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.18 * S],
        [L.rBarrelBase * 1.14, -0.18 * S],
        [L.rBarrelBase * 1.14, b1],
        [L.rBarrelBase * 0.96, b1 + 0.05 * S],
        [L.rBarrelBase * 0.90, b2],
        [L.rBarrelBase * 1.06, b2 + 0.04 * S],
        [L.rBarrelBase * 1.06, b3],
        [L.rBarrelBase * 0.82, b3 + 0.05 * S],
        [L.rBarrelTip, L.bLen - 0.06 * S],
        [L.rBarrelTip * 1.16, L.bLen - 0.04 * S],
        [L.rBarrelTip * 1.16, L.bLen],
        [0, L.bLen]
    ], 18));
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('arty_main_barrel', barrelGeo, matSteel));
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    // Slotted twin-baffle muzzle brake
    const muzzleBody = markNamedPart(makeMesh('arty_muzzle_brake', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.21 * S, L.muzzleLen, 0.024 * S, 2, L.smooth)), matFrame));
    muzzleBody.position.set(0, 0, L.barrelTipZ + L.muzzleLen * 0.46);
    recoilPivot.add(muzzleBody);

    for (const sgn of [-1, 1]) {
        const vent = makeMesh(
            `arty_muzzle_vent_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.032 * S, 0.125 * S, L.muzzleLen * 0.66, 0.018 * S, 0.022 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matPad
        );
        vent.position.set(sgn * 0.118 * S, 0, L.barrelTipZ + L.muzzleLen * 0.46);
        recoilPivot.add(vent);
    }

    const boreGeo = makeLatheProfile([[0, 0], [L.rBarrelTip * 0.72, 0], [L.rBarrelTip * 0.72, 0.025 * S], [0, 0.025 * S]], 14);
    boreGeo.rotateX(Math.PI * 0.5);
    const muzzleBore = makeMesh('arty_muzzle_bore', boreGeo, matPad);
    muzzleBore.position.set(0, 0, L.barrelTipZ + L.muzzleLen * 0.92);
    recoilPivot.add(muzzleBore);
    boreGeo.dispose();

    // Heavy sliding-wedge breech block & brass operating lever
    const breechBlock = markNamedPart(makeMesh('arty_breech_block', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.30 * S, L.breechLen, 0.028 * S, 2, L.smooth)), matArmor));
    breechBlock.position.set(0, 0, -L.breechLen * 0.5 - 0.14 * S);
    recoilPivot.add(breechBlock);

    const leverArm = makeStrutBetween('arty_breech_lever', [0.14 * S, 0.02 * S, -0.34 * S], [0.27 * S, 0.14 * S, -0.44 * S], 0.018 * S, matBrass, { embed: 0.02 * S, radialSeg: 8, parent: recoilPivot });
    leverArm.castShadow = true;
    const leverGrip = makeMesh('arty_breech_grip', makeRoundedBox(0.044 * S, 0.095 * S, 0.044 * S, 0.014 * S, 2, L.smooth), matWood);
    leverGrip.position.set(0.28 * S, 0.16 * S, -0.45 * S);
    recoilPivot.add(leverGrip);

    // Circular rear breech pressure gauge (clipCircle: true + shape: 'circle')
    const dialBezelGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.024 * S], [0, 0.024 * S]], 14);
    dialBezelGeo.rotateX(-Math.PI * 0.5);
    const dialBezel = makeMesh('arty_breech_gauge_bezel', dialBezelGeo, matBrass);
    dialBezel.position.set(0, 0.04 * S, -L.breechLen - 0.135 * S);
    recoilPivot.add(dialBezel);
    dialBezelGeo.dispose();

    const matDial = makeCanvasDecal('mat_arty_breech_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.26); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('arty_breech_gauge_face', dialBezel, matDial, [0.115 * S, 0.115 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: recoilPivot
    });

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleSocketZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_exhaust', recoilPivot, [0, 0.04 * S, -L.breechLen - 0.18 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addSocket('optic_rail', turretYawPivot, [-L.cheekX - 0.10 * S, L.trunnionRelY + 0.15 * S, 0.06 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(basePlinth, { name: 'col_arty_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretDeck, { name: 'col_arty_carriage', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(barrelMesh, { name: 'col_arty_barrel', type: 'capsule', axis: 'z', parentNode: barrelPitchPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}