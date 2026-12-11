// Asset: graphite_fishing_rod | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi IM10 graphite spinning rod with rotary reel, graduated ceramic guides, and optional skinned lure rig.
// Pivot: grip-center [0,0,0], rod blank +Y, spinning reel & guides +Z, asymmetric crank +X.

export const meta = {
    id: 'graphite_fishing_rod',
    name: 'Graphite Fishing Rod',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_tool', 'two_handed_optional', 'rotary_reel', 'castable_line'],
    sceneTags: ['fishing', 'rod', 'graphite', 'tool', 'outdoor', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'tournament_carbon', options: ['tournament_carbon', 'cobalt_pro', 'emerald_stream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rodLength: { type: 'number', group: 'proportion', default: 1.48, min: 1.16, max: 1.80, step: 0.16 },
        reelSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.24, step: 0.06 },
        hasLureRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tournament Carbon', values: { finish: 'tournament_carbon', accentColor: '', rodLength: 1.48, reelSize: 1.0, hasLureRig: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ultralight Stream', values: { finish: 'emerald_stream', accentColor: '', rodLength: 1.16, reelSize: 0.82, hasLureRig: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Surf Caster Pro', values: { finish: 'cobalt_pro', accentColor: '', rodLength: 1.80, reelSize: 1.24, hasLureRig: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Bite Rig', values: { finish: 'tournament_carbon', accentColor: '#00E5FF', rodLength: 1.48, reelSize: 1.06, hasLureRig: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Jigging Rod', values: { finish: 'cobalt_pro', accentColor: '#FF9E2C', rodLength: 1.32, reelSize: 1.18, hasLureRig: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tackle_box_cozy', 'floating_fishing_bobber', 'fishing_landing_net', 'wooden_bait_bucket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeRecessedPanel, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['tournament_carbon', 'cobalt_pro', 'emerald_stream'], 'tournament_carbon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rodLength = clamp(options.rodLength, 1.16, 1.80, 1.48);
    const reelSize = clamp(options.reelSize, 0.82, 1.24, 1.0);
    const hasLureRig = options.hasLureRig !== undefined ? Boolean(options.hasLureRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, rodLength, reelSize, hasLureRig, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        tournament_carbon: {
            graphite: '#2E343E',
            cork: '#C89B6E',
            gunmetal: '#3A414A',
            steel: '#C4D0DC',
            accent: '#D4A24C',
            eva: '#262B32',
            line: '#8FD3F4',
            bobber: '#C93B4B',
            glow: '#FF9E2C'
        },
        cobalt_pro: {
            graphite: '#283244',
            cork: '#B88D64',
            gunmetal: '#2F3848',
            steel: '#CFD9E4',
            accent: '#2F6FD6',
            eva: '#222730',
            line: '#A8E4FF',
            bobber: '#FF6B35',
            glow: '#00E5FF'
        },
        emerald_stream: {
            graphite: '#283A36',
            cork: '#CFA376',
            gunmetal: '#35403E',
            steel: '#C8D2D8',
            accent: '#3B8C5A',
            eva: '#252B28',
            line: '#B8F0D8',
            bobber: '#D94350',
            glow: '#56E39F'
        }
    };
    const pal = PALETTES[finish] || PALETTES.tournament_carbon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rs = reelSize * S;
    const L = strictLayout({
        S,
        rs,
        rodLen: rodLength * S,
        buttBottomY: -0.28 * S,
        rearGripTopY: -0.145 * S,
        mainGripBotY: -0.088 * S,
        mainGripTopY: 0.052 * S,
        seatCenterY: 0.095 * S,
        foreGripBotY: 0.132 * S,
        foreGripTopY: 0.215 * S,
        rGrip: 0.024 * S,
        rBlankBase: 0.0145 * S,
        rBlankTip: 0.0046 * S,
        tipFlexZ: 0.082 * S,
        reelStemLen: 0.072 * rs,
        reelCenterY: 0.086 * S,
        reelCenterZ: 0.084 * rs,
        reelBodyW: 0.056 * rs,
        reelBodyH: 0.068 * rs,
        reelBodyD: 0.082 * rs,
        rSpool: 0.036 * rs,
        spoolLen: 0.052 * rs,
        rBobber: 0.024 * S,
        lineHangLen: 0.175 * S
    });

    const matGraphite = makeMat('mat_rod_graphite', 'primary_surface', {
        color: pal.graphite, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.35, microKind: 'carbon_weave'
    });
    const matCork = makeMat('mat_rod_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.78, metalness: 0.02, microKind: 'cork'
    });
    const matEva = makeMat('mat_rod_eva', 'secondary_trim', {
        color: pal.eva, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGunmetal = makeMat('mat_rod_gunmetal', 'metal_hardware', {
        color: pal.gunmetal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_rod_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matAccent = makeMat('mat_rod_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.84
    });
    const matLine = makeMat('mat_rod_line', 'cloth_accent', {
        color: pal.line, roughness: 0.60, metalness: 0.04
    });
    const matBobberTop = makeMat('mat_rod_bobber_top', 'cloth_accent', {
        color: pal.bobber, roughness: 0.36, metalness: 0.04
    });
    const matBobberBot = makeMat('mat_rod_bobber_bot', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.38, metalness: 0.04
    });
    const matGlow = makeMat('mat_rod_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.tournament_carbon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rod_graphite) matByName.mat_rod_graphite.color.set(p.graphite);
        if (matByName.mat_rod_cork) matByName.mat_rod_cork.color.set(p.cork);
        if (matByName.mat_rod_gunmetal) matByName.mat_rod_gunmetal.color.set(p.gunmetal);
        if (matByName.mat_rod_steel) matByName.mat_rod_steel.color.set(p.steel);
        if (matByName.mat_rod_accent) matByName.mat_rod_accent.color.set(p.accent);
        if (matByName.mat_rod_line) matByName.mat_rod_line.color.set(p.line);
        if (matByName.mat_rod_bobber_top) matByName.mat_rod_bobber_top.color.set(p.bobber);
        if (matByName.mat_rod_glow) {
            matByName.mat_rod_glow.color.set(g);
            setDayEmissive(matByName.mat_rod_glow, g, 0.28);
            setNightEmissive(matByName.mat_rod_glow, g, 1.55);
        }
    });

    // 1. Split-Grip Ergonomic Handle Assembly (centered on grip [0,0,0])
    const buttCapGeo = makeLatheProfile([
        [0, L.buttBottomY],
        [0.022 * S, L.buttBottomY],
        [0.028 * S, L.buttBottomY + 0.012 * S],
        [0.026 * S, L.buttBottomY + 0.036 * S],
        [0.022 * S, L.buttBottomY + 0.044 * S],
        [0, L.buttBottomY + 0.044 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('rod_fighting_butt', buttCapGeo, matEva)));
    buttCapGeo.dispose();

    const buttTrimGeo = makeLatheProfile([
        [0, L.buttBottomY + 0.040 * S],
        [0.025 * S, L.buttBottomY + 0.040 * S],
        [0.027 * S, L.buttBottomY + 0.048 * S],
        [0.025 * S, L.buttBottomY + 0.056 * S],
        [0, L.buttBottomY + 0.056 * S]
    ], 16);
    animGroup.add(makeMesh('rod_butt_trim_ring', buttTrimGeo, matAccent));
    buttTrimGeo.dispose();

    const rearCorkGeo = makeLatheProfile([
        [0, L.buttBottomY + 0.050 * S],
        [0.023 * S, L.buttBottomY + 0.050 * S],
        [0.027 * S, L.buttBottomY + 0.088 * S],
        [0.024 * S, L.rearGripTopY - 0.008 * S],
        [0.019 * S, L.rearGripTopY],
        [0, L.rearGripTopY]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('rod_rear_cork_grip', rearCorkGeo, matCork)));
    rearCorkGeo.dispose();

    const splitShaftGeo = makeLatheProfile([
        [0, L.rearGripTopY - 0.010 * S],
        [0.0145 * S, L.rearGripTopY - 0.010 * S],
        [0.0155 * S, L.mainGripBotY + 0.010 * S],
        [0, L.mainGripBotY + 0.010 * S]
    ], 14);
    animGroup.add(makeMesh('rod_split_grip_shaft', splitShaftGeo, matGraphite));
    splitShaftGeo.dispose();

    const mainCorkGeo = makeLatheProfile([
        [0, L.mainGripBotY],
        [0.019 * S, L.mainGripBotY],
        [L.rGrip * 1.08, L.mainGripBotY + 0.028 * S],
        [L.rGrip * 0.96, -0.015 * S],
        [L.rGrip * 1.04, 0.018 * S],
        [L.rGrip * 0.94, L.mainGripTopY],
        [0, L.mainGripTopY]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('rod_main_cork_grip', mainCorkGeo, matCork)));
    mainCorkGeo.dispose();

    // 2. Anodized Reel Seat, Locking Collars & Foregrip
    const seatGeo = makeLatheProfile([
        [0, L.mainGripTopY - 0.012 * S],
        [0.022 * S, L.mainGripTopY - 0.012 * S],
        [0.025 * S, L.mainGripTopY + 0.004 * S],
        [0.021 * S, L.seatCenterY - 0.018 * S],
        [0.021 * S, L.seatCenterY + 0.018 * S],
        [0.025 * S, L.foreGripBotY + 0.006 * S],
        [0.021 * S, L.foreGripBotY + 0.014 * S],
        [0, L.foreGripBotY + 0.014 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('rod_reel_seat', seatGeo, matGunmetal)));
    seatGeo.dispose();

    for (const [idx, yHood] of [L.mainGripTopY + 0.006 * S, L.foreGripBotY - 0.006 * S].entries()) {
        const hoodGeo = makeLatheProfile([
            [0, yHood - 0.012 * S],
            [0.027 * S, yHood - 0.012 * S],
            [0.028 * S, yHood],
            [0.026 * S, yHood + 0.012 * S],
            [0, yHood + 0.012 * S]
        ], 16);
        animGroup.add(makeMesh(`rod_seat_collar_${idx}`, hoodGeo, matAccent));
        hoodGeo.dispose();
    }

    const foreGripGeo = makeLatheProfile([
        [0, L.foreGripBotY],
        [0.023 * S, L.foreGripBotY],
        [0.025 * S, L.foreGripBotY + 0.032 * S],
        [0.020 * S, L.foreGripTopY - 0.012 * S],
        [0.016 * S, L.foreGripTopY],
        [0, L.foreGripTopY]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('rod_foregrip_cork', foreGripGeo, matCork)));
    foreGripGeo.dispose();

    const windingCheckGeo = makeLatheProfile([
        [0, L.foreGripTopY - 0.008 * S],
        [0.0185 * S, L.foreGripTopY - 0.008 * S],
        [0.0195 * S, L.foreGripTopY + 0.006 * S],
        [0.0160 * S, L.foreGripTopY + 0.018 * S],
        [0, L.foreGripTopY + 0.018 * S]
    ], 16);
    animGroup.add(makeMesh('rod_winding_check', windingCheckGeo, matAccent));
    windingCheckGeo.dispose();

    // Hook-keeper wire loop above foregrip on +Z
    const keeperGeo = makeTaperedTube([
        [0, L.foreGripTopY + 0.028 * S, L.rBlankBase * 0.72],
        [0, L.foreGripTopY + 0.038 * S, L.rBlankBase + 0.016 * S],
        [0, L.foreGripTopY + 0.056 * S, L.rBlankBase + 0.015 * S],
        [0, L.foreGripTopY + 0.064 * S, L.rBlankBase * 0.72]
    ], 0.0028 * S, 10, 6);
    animGroup.add(makeMesh('rod_hook_keeper', keeperGeo, matSteel));
    keeperGeo.dispose();

    // 3. Tapered Graphite Blank with Gentle Loaded Flex (+Z)
    const blankStartY = L.foreGripTopY - 0.012 * S;
    const blankPts = [];
    const blankRadii = [];
    const blankSteps = 12;
    for (let i = 0; i <= blankSteps; i++) {
        const t = i / blankSteps;
        const y = blankStartY + t * L.rodLen;
        const z = L.tipFlexZ * Math.pow(t, 2.35);
        const r = L.rBlankBase * (1 - t) + L.rBlankTip * t;
        blankPts.push([0, y, z]);
        blankRadii.push(r);
    }
    const blankGeo = makeTaperedTube(blankPts, blankRadii, 28, 12, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('rod_graphite_blank', blankGeo, matGraphite)));
    blankGeo.dispose();

    const evalBlankAt = (t) => {
        const y = blankStartY + t * L.rodLen;
        const z = L.tipFlexZ * Math.pow(t, 2.35);
        const r = L.rBlankBase * (1 - t) + L.rBlankTip * t;
        return { y, z, r };
    };

    // Mid-blank spigot ferrule & decorative wraps
    const ferruleT = 0.46;
    const ferr = evalBlankAt(ferruleT);
    const ferruleGeo = makeLatheProfile([
        [0, -0.024 * S],
        [ferr.r + 0.0042 * S, -0.024 * S],
        [ferr.r + 0.0046 * S, 0],
        [ferr.r + 0.0038 * S, 0.024 * S],
        [0, 0.024 * S]
    ], 14);
    const ferruleMesh = markNamedPart(makeMesh('rod_spigot_ferrule', ferruleGeo, matGunmetal));
    ferruleMesh.position.set(0, ferr.y, ferr.z);
    ferruleMesh.rotation.x = 0.06;
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    for (const [idx, dt] of [-0.019, 0.019].entries()) {
        const fw = evalBlankAt(ferruleT + dt);
        const wrapGeo = makeLatheProfile([
            [0, -0.006 * S],
            [fw.r + 0.0032 * S, -0.006 * S],
            [fw.r + 0.0032 * S, 0.006 * S],
            [0, 0.006 * S]
        ], 12);
        const wrapMesh = makeMesh(`rod_ferrule_wrap_${idx}`, wrapGeo, matAccent);
        wrapMesh.position.set(0, fw.y, fw.z);
        wrapMesh.rotation.x = 0.06;
        animGroup.add(wrapMesh);
        wrapGeo.dispose();
    }

    // 4. Graduated Line Guides along +Z (Stripping Guide -> Mid Guides -> Tip-Top)
    const guideSpecs = [
        { t: 0.16, rRing: 0.024 * S, standOff: 0.044 * S },
        { t: 0.34, rRing: 0.018 * S, standOff: 0.033 * S },
        { t: 0.54, rRing: 0.014 * S, standOff: 0.024 * S },
        { t: 0.72, rRing: 0.011 * S, standOff: 0.018 * S },
        { t: 0.88, rRing: 0.009 * S, standOff: 0.014 * S }
    ];
    for (const [idx, gSpec] of guideSpecs.entries()) {
        const pt = evalBlankAt(gSpec.t);
        const ringY = pt.y + 0.008 * S;
        const ringZ = pt.z + pt.r + gSpec.standOff;

        // Thread wrap collar on blank
        const gWrapGeo = makeLatheProfile([
            [0, -0.011 * S],
            [pt.r + 0.0028 * S, -0.011 * S],
            [pt.r + 0.0028 * S, 0.011 * S],
            [0, 0.011 * S]
        ], 10);
        const gWrap = makeMesh(`rod_guide_wrap_${idx}`, gWrapGeo, matAccent);
        gWrap.position.set(0, pt.y, pt.z);
        animGroup.add(gWrap);
        gWrapGeo.dispose();

        // Twin angled guide legs
        for (const sx of [-1, 1]) {
            const legGeo = makeTaperedTube([
                [0, pt.y - 0.012 * S, pt.z + pt.r * 0.65],
                [sx * gSpec.rRing * 0.58, pt.y - 0.002 * S, pt.z + pt.r + gSpec.standOff * 0.55],
                [sx * gSpec.rRing * 0.88, ringY, ringZ]
            ], [0.0032 * S, 0.0028 * S, 0.0024 * S], 8, 6);
            animGroup.add(makeMesh(`rod_guide_leg_${idx}_${sx > 0 ? 'l' : 'r'}`, legGeo, matSteel));
            legGeo.dispose();
        }

        // Outer steel ring & inner glossy ceramic insert
        const outerRingGeo = new THREE.TorusGeometry(gSpec.rRing, 0.0034 * S, 8, 16);
        const outerRing = makeMesh(`rod_guide_frame_${idx}`, outerRingGeo, matSteel);
        outerRing.position.set(0, ringY, ringZ);
        outerRing.rotation.x = Math.PI * 0.5;
        animGroup.add(outerRing);
        outerRingGeo.dispose();

        const ceramicGeo = new THREE.TorusGeometry(gSpec.rRing * 0.82, 0.0026 * S, 6, 14);
        const ceramicRing = makeMesh(`rod_guide_ceramic_${idx}`, ceramicGeo, matGunmetal);
        ceramicRing.position.set(0, ringY, ringZ);
        ceramicRing.rotation.x = Math.PI * 0.5;
        animGroup.add(ceramicRing);
        ceramicGeo.dispose();
    }

    // Tip-top glow wrap & tip guide eye
    const tipPt = evalBlankAt(1.0);
    const tipGlowGeo = makeLatheProfile([
        [0, -0.022 * S],
        [tipPt.r + 0.0024 * S, -0.022 * S],
        [tipPt.r + 0.0032 * S, 0.006 * S],
        [0, 0.006 * S]
    ], 12);
    const tipGlowMesh = markNamedPart(makeMesh('rod_tip_glow_sleeve', tipGlowGeo, matGlow));
    tipGlowMesh.position.set(0, tipPt.y, tipPt.z);
    tipGlowMesh.rotation.x = 0.14;
    animGroup.add(tipGlowMesh);
    tipGlowGeo.dispose();

    const tipEyeY = tipPt.y + 0.010 * S;
    const tipEyeZ = tipPt.z + 0.011 * S;
    const tipBridgeGeo = makeTaperedTube([
        [0, tipPt.y - 0.006 * S, tipPt.z],
        [0, tipEyeY, tipEyeZ]
    ], [0.0044 * S, 0.0032 * S], 6, 6);
    animGroup.add(makeMesh('rod_tip_bridge', tipBridgeGeo, matSteel));
    tipBridgeGeo.dispose();

    const tipRingGeo = new THREE.TorusGeometry(0.0085 * S, 0.0028 * S, 8, 14);
    const tipRing = markNamedPart(makeMesh('rod_tip_top_guide', tipRingGeo, matSteel));
    tipRing.position.set(0, tipEyeY, tipEyeZ);
    tipRing.rotation.x = Math.PI * 0.42;
    animGroup.add(tipRing);
    tipRingGeo.dispose();

    // 5. Spinning Reel Assembly (+Z under reel seat)
    const reelFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * rs, 0.072 * S, 0.016 * rs, 0.005 * rs, 2, 2.5));
    const reelFoot = makeMesh('reel_seat_foot', reelFootGeo, matGunmetal);
    reelFoot.position.set(0, L.seatCenterY, 0.019 * S);
    animGroup.add(reelFoot);
    reelFootGeo.dispose();

    const stemPts = [
        [0, L.seatCenterY, 0.020 * S],
        [0, L.seatCenterY - 0.004 * rs, L.reelCenterZ * 0.55],
        [0, L.reelCenterY, L.reelCenterZ]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.010 * rs, 0.009 * rs, 0.014 * rs], 10, 8, { profile: 'rect', aspect: 1.45, normalHint: [0, 1, 0] });
    animGroup.add(markNamedPart(makeMesh('reel_mounting_stem', stemGeo, matGunmetal)));
    stemGeo.dispose();

    // Main gearbox body (rounded chunky silhouette)
    const reelBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.reelBodyW, L.reelBodyH, L.reelBodyD, 0.016 * rs, 2, 2.5));
    const reelBody = markNamedPart(makeMesh('reel_gearbox_body', reelBodyGeo, matGunmetal));
    reelBody.position.set(0, L.reelCenterY - 0.012 * rs, L.reelCenterZ + 0.004 * rs);
    animGroup.add(reelBody);
    reelBodyGeo.dispose();

    // Recessed side inspection plate on +X (behind crank)
    const sidePlateGeo = makeRecessedPanel(0.012 * rs, L.reelBodyH * 0.68, L.reelBodyD * 0.68, 0.006 * rs, 0.004 * rs, 0.003 * rs, { upAxis: '+x' });
    const sidePlate = makeMesh('reel_side_plate', sidePlateGeo, matAccent);
    sidePlate.position.set(L.reelBodyW * 0.50 + 0.002 * rs, L.reelCenterY - 0.012 * rs, L.reelCenterZ + 0.004 * rs);
    animGroup.add(sidePlate);
    sidePlateGeo.dispose();

    // Spec emblem decal on unobstructed -X side of reel gearbox
    const reelDecalMat = makeCanvasDecal('mat_reel_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.gunmetal;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.steel;
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IM10', w * 0.5, h * 0.36, w - 44);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('5.2:1 PRO', w * 0.5, h * 0.68, w - 44);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.25 });
    mountSurfaceDecal('reel_spec_decal', reelBody, reelDecalMat, [L.reelBodyD * 0.56, L.reelBodyH * 0.56], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear bite-alarm core_pivot (Energy Core contract on -Y rear of reel body)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.reelCenterY - 0.012 * rs - L.reelBodyH * 0.52, L.reelCenterZ + 0.004 * rs], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const bezelGeo = makeLatheProfile([
        [0, 0.008 * rs],
        [0.016 * rs, 0.008 * rs],
        [0.018 * rs, -0.004 * rs],
        [0.014 * rs, -0.010 * rs],
        [0, -0.010 * rs]
    ], 14);
    corePivot.add(makeMesh('reel_drag_bezel', bezelGeo, matAccent));
    bezelGeo.dispose();

    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * rs, 0)));
    const coreGem = makeMesh('reel_bite_sensor_core', coreGemGeo, matGlow, false);
    coreGem.position.set(0, -0.010 * rs, 0);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    // Forward Spool Shaft & Spooled Braided Line (+Y direction aligned with blank!)
    const spoolBaseY = L.reelCenterY + L.reelBodyH * 0.36;
    const spoolZ = L.reelCenterZ + 0.020 * rs;

    const spoolGeo = makeLatheProfile([
        [0, 0],
        [L.rSpool * 0.96, 0],
        [L.rSpool * 1.04, 0.006 * rs],
        [L.rSpool * 0.72, 0.010 * rs],
        [L.rSpool * 0.72, L.spoolLen - 0.010 * rs],
        [L.rSpool * 1.02, L.spoolLen - 0.005 * rs],
        [L.rSpool * 0.92, L.spoolLen],
        [0, L.spoolLen]
    ], 22);
    const spoolMesh = markNamedPart(makeMesh('reel_aluminum_spool', spoolGeo, matSteel));
    spoolMesh.position.set(0, spoolBaseY, spoolZ);
    animGroup.add(spoolMesh);
    spoolGeo.dispose();

    const lineSpoolGeo = makeLatheProfile([
        [0, 0.009 * rs],
        [L.rSpool * 0.92, 0.009 * rs],
        [L.rSpool * 0.95, L.spoolLen * 0.5],
        [L.rSpool * 0.92, L.spoolLen - 0.009 * rs],
        [0, L.spoolLen - 0.009 * rs]
    ], 20);
    const lineSpool = makeMesh('reel_braided_line_drum', lineSpoolGeo, matLine);
    lineSpool.position.set(0, spoolBaseY, spoolZ);
    animGroup.add(lineSpool);
    lineSpoolGeo.dispose();

    const dragKnobGeo = makeLatheProfile([
        [0, L.spoolLen - 0.004 * rs],
        [L.rSpool * 0.54, L.spoolLen - 0.004 * rs],
        [L.rSpool * 0.48, L.spoolLen + 0.014 * rs],
        [0, L.spoolLen + 0.016 * rs]
    ], 14);
    const dragKnob = makeMesh('reel_front_drag_knob', dragKnobGeo, matAccent);
    dragKnob.position.set(0, spoolBaseY, spoolZ);
    animGroup.add(dragKnob);
    dragKnobGeo.dispose();

    // Rotary Bail & Rotor Assembly (reel_rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('reel_rotor_pivot', animGroup, [0, spoolBaseY - 0.004 * rs, spoolZ], {
        role: 'rotary_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorCupGeo = makeLatheProfile([
        [0, -0.012 * rs],
        [L.rSpool * 1.10, -0.012 * rs],
        [L.rSpool * 1.18, 0.004 * rs],
        [L.rSpool * 1.04, 0.010 * rs],
        [0, 0.010 * rs]
    ], 18);
    rotorPivot.add(makeMesh('reel_rotor_cup', rotorCupGeo, matGunmetal));
    rotorCupGeo.dispose();

    for (const sx of [-1, 1]) {
        const armGeo = makeTaperedTube([
            [sx * L.rSpool * 1.06, 0.002 * rs, 0],
            [sx * L.rSpool * 1.24, L.spoolLen * 0.52, 0],
            [sx * L.rSpool * 1.16, L.spoolLen + 0.008 * rs, 0]
        ], [0.008 * rs, 0.007 * rs, 0.006 * rs], 8, 8, { profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1] });
        rotorPivot.add(makeMesh(`reel_rotor_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matGunmetal));
        armGeo.dispose();
    }

    const bailGeo = makeTaperedTube([
        [-L.rSpool * 1.15, L.spoolLen + 0.006 * rs, 0],
        [-L.rSpool * 0.85, L.spoolLen + 0.022 * rs, L.rSpool * 0.92],
        [0, L.spoolLen + 0.028 * rs, L.rSpool * 1.26],
        [L.rSpool * 0.85, L.spoolLen + 0.022 * rs, L.rSpool * 0.92],
        [L.rSpool * 1.15, L.spoolLen + 0.006 * rs, 0]
    ], 0.0032 * rs, 14, 6);
    rotorPivot.add(makeMesh('reel_bail_wire', bailGeo, matSteel));
    bailGeo.dispose();

    const rollerGeo = makeLatheProfile([
        [0, -0.007 * rs],
        [0.0085 * rs, -0.007 * rs],
        [0.0085 * rs, 0.007 * rs],
        [0, 0.007 * rs]
    ], 12);
    const rollerMesh = makeMesh('reel_line_roller', rollerGeo, matAccent);
    rollerMesh.position.set(L.rSpool * 1.14, L.spoolLen + 0.008 * rs, 0);
    rollerMesh.rotation.z = Math.PI * 0.5;
    rotorPivot.add(rollerMesh);
    rollerGeo.dispose();

    // Asymmetric Crank Handle Assembly on +X (reel_crank_pivot)
    const crankPivot = markNamedPart(mountPivotAtLocal('reel_crank_pivot', animGroup, [L.reelBodyW * 0.52, L.reelCenterY - 0.012 * rs, L.reelCenterZ + 0.004 * rs], {
        role: 'rotary_crank', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    const crankHubGeo = makeLatheProfile([
        [0, -0.008 * rs],
        [0.012 * rs, -0.008 * rs],
        [0.011 * rs, 0.016 * rs],
        [0, 0.016 * rs]
    ], 12);
    const crankHub = makeMesh('reel_crank_hub', crankHubGeo, matSteel);
    crankHub.rotation.z = -Math.PI * 0.5;
    crankPivot.add(crankHub);
    crankHubGeo.dispose();

    const crankArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.009 * rs, -0.010 * rs],
        [0.009 * rs, -0.010 * rs],
        [0.011 * rs, 0.056 * rs],
        [0.006 * rs, 0.068 * rs],
        [-0.006 * rs, 0.068 * rs],
        [-0.011 * rs, 0.056 * rs]
    ], 0.010 * rs, 0.003 * rs, { axis: 'x', cornerRadius: 0.004 * rs, bevelSegments: 2 }));
    const crankArm = makeMesh('reel_crank_arm', crankArmGeo, matSteel);
    crankArm.position.set(0.016 * rs, 0, 0);
    crankPivot.add(crankArm);
    crankArmGeo.dispose();

    const crankKnobGeo = makeLatheProfile([
        [0, 0],
        [0.008 * rs, 0],
        [0.014 * rs, 0.010 * rs],
        [0.016 * rs, 0.024 * rs],
        [0.012 * rs, 0.036 * rs],
        [0, 0.038 * rs]
    ], 14);
    const crankKnob = makeMesh('reel_crank_knob', crankKnobGeo, matEva);
    crankKnob.position.set(0.018 * rs, 0.058 * rs, 0);
    crankKnob.rotation.z = -Math.PI * 0.5;
    crankPivot.add(crankKnob);
    crankKnobGeo.dispose();

    // 6. Optional Castable Line, Bobber Float & Spoon Lure (Structure Toggle)
    if (hasLureRig) {
        // Tensioned main line running from reel roller up through guides to tip-top
        const guideLinePts = [[0, spoolBaseY + L.spoolLen * 0.5, spoolZ + L.rSpool * 0.88]];
        for (const gSpec of guideSpecs) {
            const pt = evalBlankAt(gSpec.t);
            guideLinePts.push([0, pt.y + 0.008 * S, pt.z + pt.r + gSpec.standOff]);
        }
        guideLinePts.push([0, tipEyeY, tipEyeZ]);
        const mainLineGeo = makeTaperedTube(guideLinePts, 0.0018 * S, 24, 6);
        animGroup.add(makeMesh('rod_running_line', mainLineGeo, matLine));
        mainLineGeo.dispose();

        // Skinned hanging drop line + vinyl bobber + spoon lure
        const linePivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, tipEyeY, tipEyeZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));

        const lineRig = makeSkinnedTube('rod_leader_line', [
            [0, 0, 0],
            [0.004 * S, -L.lineHangLen * 0.48, 0.008 * S],
            [0.006 * S, -L.lineHangLen, 0.014 * S]
        ], [0.0022 * S, 0.0020 * S, 0.0020 * S], matLine, {
            boneCount: 3, bonePrefix: 'tassel', parent: linePivot, profile: 'round'
        });
        for (const b of lineRig.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        // Bobber & Spoon Lure mounted cleanly on lineRig.tipBone
        const bobberTopGeo = makeLatheProfile([
            [0, 0],
            [L.rBobber, 0],
            [L.rBobber * 0.92, L.rBobber * 0.55],
            [L.rBobber * 0.52, L.rBobber * 0.95],
            [0, L.rBobber * 1.05]
        ], 16);
        const bobberTop = makeMesh('lure_bobber_top', bobberTopGeo, matBobberTop);
        bobberTop.position.set(lineRig.tipLocalPos[0], lineRig.tipLocalPos[1] + 0.036 * S, lineRig.tipLocalPos[2]);
        lineRig.tipBone.add(bobberTop);
        bobberTopGeo.dispose();

        const bobberBotGeo = makeLatheProfile([
            [0, -L.rBobber * 1.05],
            [L.rBobber * 0.52, -L.rBobber * 0.95],
            [L.rBobber * 0.92, -L.rBobber * 0.55],
            [L.rBobber, 0],
            [0, 0]
        ], 16);
        const bobberBot = makeMesh('lure_bobber_bottom', bobberBotGeo, matBobberBot);
        bobberBot.position.set(lineRig.tipLocalPos[0], lineRig.tipLocalPos[1] + 0.036 * S, lineRig.tipLocalPos[2]);
        lineRig.tipBone.add(bobberBot);
        bobberBotGeo.dispose();

        const spoonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0.022 * S],
            [0.011 * S, 0.008 * S],
            [0.013 * S, -0.010 * S],
            [0.007 * S, -0.024 * S],
            [0, -0.028 * S],
            [-0.007 * S, -0.024 * S],
            [-0.013 * S, -0.010 * S],
            [-0.011 * S, 0.008 * S]
        ], 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }));
        const spoonLure = markNamedPart(makeMesh('lure_metal_spoon', spoonGeo, matAccent));
        spoonLure.position.set(lineRig.tipLocalPos[0], lineRig.tipLocalPos[1] - 0.022 * S, lineRig.tipLocalPos[2]);
        lineRig.tipBone.add(spoonLure);
        spoonGeo.dispose();

        const strikeBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
        const strikeBead = makeMesh('lure_glow_bead', strikeBeadGeo, matGlow, false);
        strikeBead.position.set(lineRig.tipLocalPos[0], lineRig.tipLocalPos[1] + 0.004 * S, lineRig.tipLocalPos[2]);
        lineRig.tipBone.add(strikeBead);
        strikeBeadGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('grip_offhand', animGroup, [0, -0.175 * S, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('tip_fx', animGroup, [0, tipEyeY, tipEyeZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_rod_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_rod_reel',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.reelCenterY + 0.015 * rs, L.reelCenterZ + 0.012 * rs],
        halfExtents: [L.reelBodyW * 0.72, L.reelBodyH * 0.85, L.reelBodyD * 0.72],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}