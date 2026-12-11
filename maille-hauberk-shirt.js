// Asset: maille_hauberk_shirt | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Riveted chainmail hauberk over quilted gambeson with conformed knight belt, articulated ventail clasp & hip pouch
// Host-envelope-aware wearable torso armor sized for 1.75m vinyl_chibi characters

export const meta = {
    id: 'maille_hauberk_shirt',
    name: 'Maille Hauberk Shirt',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_torso', 'articulated_clasp', 'belt_gear'],
    sceneTags: ['armor', 'chainmail', 'hauberk', 'medieval', 'knight', 'wearable'],
    region: ['medieval_europe'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'bright_steel',
            options: ['bright_steel', 'blackened_iron', 'gilded_paladin']
        },
        fitClearance: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.92,
            max: 1.15,
            step: 0.05
        },
        hasBaldric: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        hasMantlet: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.25
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.85,
            max: 1.2,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Bright Steel Hauberk',
            values: { colorway: 'bright_steel', fitClearance: 1.0, hasBaldric: true, hasMantlet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Byrnie Shirt',
            values: { colorway: 'blackened_iron', fitClearance: 0.95, hasBaldric: false, hasMantlet: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Grand Paladin Hauberk',
            values: { colorway: 'gilded_paladin', fitClearance: 1.12, hasBaldric: true, hasMantlet: true, openAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Vigil Open Clasp',
            values: { colorway: 'gilded_paladin', fitClearance: 1.0, hasBaldric: true, hasMantlet: false, openAmount: 0.75, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Blackened Mantlet Mail',
            values: { colorway: 'blackened_iron', fitClearance: 1.05, hasBaldric: false, hasMantlet: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['knight_kite_shield', 'kettle_war_helm', 'padded_gambeson_coif', 'arming_sword_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, lodSeg, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        inferEquipmentRoleProfile, evalWearableClearance,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bright_steel', 'blackened_iron', 'gilded_paladin'], 'bright_steel');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.15, 1.0);
    const hasBaldric = options.hasBaldric !== undefined ? Boolean(options.hasBaldric) : true;
    const hasMantlet = options.hasMantlet !== undefined ? Boolean(options.hasMantlet) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, hasBaldric, hasMantlet, openAmount, nightMode, scale: S });

    const PALETTES = {
        bright_steel: {
            maille: '#AEB9C4',
            brass: '#D4A24C',
            gambeson: '#C93B4B',
            leather: '#5A3A22',
            darkTrim: '#3A414A',
            emissive: '#FF9E2C',
            heraldryBg: '#2F6FD6',
            heraldryFg: '#FFF6E5'
        },
        blackened_iron: {
            maille: '#4C545E',
            brass: '#B89558',
            gambeson: '#3B5C4A',
            leather: '#3E2B1E',
            darkTrim: '#2A2F36',
            emissive: '#00E5FF',
            heraldryBg: '#3A414A',
            heraldryFg: '#D4A24C'
        },
        gilded_paladin: {
            maille: '#C8D1DA',
            brass: '#E2B44F',
            gambeson: '#2F5FA8',
            leather: '#6A4124',
            darkTrim: '#483D35',
            emissive: '#FF9E2C',
            heraldryBg: '#C93B4B',
            heraldryFg: '#FFE6A0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bright_steel;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'paladin_knight'
    });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: hasMantlet ? 2 : 1
    });

    const torsoH = 0.46 * S;
    const L = strictLayout({
        S,
        fitClearance,
        torsoH,
        chestY: torsoH * 0.66,
        waistY: torsoH * 0.24,
        collarY: torsoH * 0.94,
        skirtBotY: -0.15 * S,
        gambesonBotY: -0.18 * S,
        shoulderX: Math.max(0.20 * S, (clr.collarHalfW || 0.21) * 0.96 * S),
        shoulderY: torsoH * 0.80,
        sleeveLen: 0.25 * S,
        rSleeveTop: 0.088 * S * fitClearance,
        rSleeveEnd: 0.072 * S * fitClearance,
        rNeckInner: 0.092 * S * fitClearance,
        rNeckOuter: 0.122 * S * fitClearance,
        rRondel: 0.064 * S,
        rMedallion: 0.048 * S,
        rRivet: 0.0085 * S,
        hasBaldric: hasBaldric ? 1 : 0,
        hasMantlet: hasMantlet ? 1 : 0
    });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth: roleProfile.hostBuildWidth * fitClearance,
        chestRx: 0.195 * S * fitClearance,
        chestRz: 0.135 * S * fitClearance,
        waistTuck: 0.84,
        hipFlare: 1.06,
        lordosisArch: 0.012 * S
    });

    const matMaille = makeMat('mat_maille_steel', 'primary_surface', {
        color: pal.maille,
        roughness: 0.29,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        normalScale: 1.15,
        weathering: 'subtle',
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        weathering: 'subtle',
        aoMode: 'warm'
    });
    const matGambeson = makeMat('mat_gambeson_linen', 'cloth_accent', {
        color: pal.gambeson,
        roughness: 0.86,
        metalness: 0.02,
        microTexture: true,
        microKind: 'cloth_fold',
        normalScale: 0.95,
        aoMode: 'warm'
    });
    const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.72,
        metalness: 0.04,
        microTexture: true,
        microKind: 'leather',
        normalScale: 0.9,
        weathering: 'subtle',
        aoMode: 'warm'
    });
    const matDarkTrim = makeMat('mat_dark_iron_trim', 'metal_hardware', {
        color: pal.darkTrim,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matEmissive = makeMat('mat_rune_emissive', 'emissive_core', {
        color: pal.emissive,
        roughness: 0.14,
        metalness: 0.15,
        emissive: pal.emissive,
        emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matHeraldryDecal = makeCanvasDecal('mat_heraldry_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.heraldryBg,
            primaryColor: pal.heraldryFg,
            accentColor: pal.brass,
            transparentBg: false
        });
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.25,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.0,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 0.28
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bright_steel;
        if (matByName.mat_maille_steel) matByName.mat_maille_steel.color.set(p.maille);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_gambeson_linen) matByName.mat_gambeson_linen.color.set(p.gambeson);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_dark_iron_trim) matByName.mat_dark_iron_trim.color.set(p.darkTrim);
        if (matByName.mat_rune_emissive) {
            matByName.mat_rune_emissive.color.set(p.emissive);
            setDayEmissive(matByName.mat_rune_emissive, p.emissive, 0.18);
            setNightEmissive(matByName.mat_rune_emissive, p.emissive, 1.35);
        }
    });

    const hauberkGroup = markNamedPart(makeGroup('hauberk_body_group'));
    hauberkGroup.position.set(0, -L.chestY, 0);
    animGroup.add(hauberkGroup);

    // 1. Primary Conformed Torso Shells (strictly <= 3 stacked shells)
    const gambesonGeo = makeConformedGarmentShell(torsoSpec, L.gambesonBotY, L.torsoH * 0.96, {
        segY: lodSeg(12, 8),
        segA: lodSeg(22, 14),
        clearance: 0.008 * S * fitClearance,
        thickness: 0.013 * S,
        hemFlare: 0.016 * S
    });
    const gambesonMesh = markNamedPart(makeMesh('gambeson_liner', gambesonGeo, matGambeson));
    hauberkGroup.add(gambesonMesh);

    const mailleGeo = makeConformedGarmentShell(torsoSpec, L.skirtBotY, L.torsoH * 0.94, {
        segY: lodSeg(14, 10),
        segA: lodSeg(24, 16),
        clearance: 0.025 * S * fitClearance,
        thickness: 0.016 * S,
        hemFlare: 0.032 * S
    });
    const mailleTorsoMesh = markNamedPart(makeMesh('maille_torso_shell', mailleGeo, matMaille));
    hauberkGroup.add(mailleTorsoMesh);

    const beltGeo = makeConformedGarmentShell(torsoSpec, L.waistY - 0.032 * S, L.waistY + 0.032 * S, {
        segY: 4,
        segA: lodSeg(24, 16),
        overOuterGarment: true,
        clearance: 0.009 * S,
        thickness: 0.013 * S
    });
    const beltMesh = markNamedPart(makeMesh('waist_belt', beltGeo, matLeather));
    hauberkGroup.add(beltMesh);

    // 2. Brass-Edged Dagged Maille Hem & Split Riding Lappets
    const hemSlice = torsoSpec.evalOuterAtY(L.skirtBotY + 0.02 * S, 0.006 * S);
    const hemTrimPts = [];
    const hemSegs = lodSeg(24, 16);
    for (let i = 0; i <= hemSegs; i++) {
        const a = (i / hemSegs) * Math.PI * 2;
        hemTrimPts.push([
            Math.sin(a) * (hemSlice.rx + 0.006 * S),
            L.skirtBotY + 0.006 * S + Math.cos(a * 8) * 0.006 * S,
            hemSlice.cz + Math.cos(a) * (hemSlice.rz + 0.006 * S)
        ]);
    }
    const hemTrimMesh = makeMesh('maille_dagged_hem_trim', makeTaperedTube(hemTrimPts, 0.009 * S, hemSegs, 6, { closed: true }), matBrass);
    hauberkGroup.add(hemTrimMesh);

    for (const [idx, zSign] of [1, -1].entries()) {
        const tag = zSign > 0 ? 'front' : 'back';
        const lappetGeo = makeCurvedPatch(0.18 * S * fitClearance, 0.13 * S, 0.014 * S, 1.8 / S, 0.45 / S, { segX: 8, segY: 6, oval: 0.35 });
        const lappet = makeMesh(`maille_split_lappet_${tag}`, lappetGeo, matMaille);
        lappet.position.set(0, L.skirtBotY - 0.035 * S, hemSlice.cz + zSign * (hemSlice.rz - 0.004 * S));
        lappet.rotation.y = zSign > 0 ? 0 : Math.PI;
        lappet.rotation.x = zSign * 0.08;
        hauberkGroup.add(lappet);

        const trimBar = makeMesh(`lappet_brass_trim_${idx + 1}`, makeRoundedBox(0.14 * S * fitClearance, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.4), matBrass);
        trimBar.position.set(0, L.skirtBotY - 0.095 * S, hemSlice.cz + zSign * (hemSlice.rz + 0.004 * S));
        hauberkGroup.add(trimBar);
    }

    // 3. Double-Walled Stand Collar, Maille Neck Ring & Articulated Ventail Clasp
    const collarSeg = lodSeg(22, 14);
    const gambesonCollarPts = [
        [L.rNeckInner, 0],
        [L.rNeckInner + 0.016 * S, 0],
        [L.rNeckInner + 0.020 * S, 0.068 * S],
        [L.rNeckInner + 0.012 * S, 0.078 * S],
        [L.rNeckInner, 0.072 * S],
        [L.rNeckInner, 0]
    ];
    const gambesonCollar = markNamedPart(makeMesh('neck_gambeson_collar', makeLatheProfile(gambesonCollarPts, collarSeg, [1.04, 1, 0.94]), matGambeson));
    gambesonCollar.position.set(0, L.collarY - 0.012 * S, 0.004 * S);
    hauberkGroup.add(gambesonCollar);

    const mailleCollarPts = [
        [L.rNeckOuter - 0.016 * S, 0],
        [L.rNeckOuter + 0.014 * S, 0],
        [L.rNeckOuter + 0.008 * S, 0.052 * S],
        [L.rNeckOuter - 0.010 * S, 0.056 * S],
        [L.rNeckOuter - 0.016 * S, 0]
    ];
    const mailleCollar = makeMesh('neck_maille_ring', makeLatheProfile(mailleCollarPts, collarSeg, [1.05, 1, 0.95]), matMaille);
    mailleCollar.position.set(0, L.collarY - 0.018 * S, 0.004 * S);
    hauberkGroup.add(mailleCollar);

    const neckBindingPts = [
        [L.rNeckOuter - 0.004 * S, 0],
        [L.rNeckOuter + 0.014 * S, 0],
        [L.rNeckOuter + 0.012 * S, 0.022 * S],
        [L.rNeckOuter - 0.004 * S, 0.022 * S],
        [L.rNeckOuter - 0.004 * S, 0]
    ];
    const neckBinding = makeMesh('neck_leather_binding', makeLatheProfile(neckBindingPts, collarSeg, [1.06, 1, 0.96]), matLeather);
    neckBinding.position.set(0, L.collarY + 0.028 * S, 0.004 * S);
    hauberkGroup.add(neckBinding);

    // Articulated Ventail Neck Clasp (Zeroed Rest Pose via makeOffsetGroup)
    const collarClaspPivot = markNamedPart(mountPivotAtLocal('collar_clasp_pivot', hauberkGroup, [0, L.collarY + 0.036 * S, L.rNeckOuter * 0.96 + 0.012 * S], {
        role: 'collar_clasp',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-48, 0] },
        defaultOpenRatio: openAmount
    }));
    const collarClaspOffset = makeOffsetGroup(collarClaspPivot, 'collar_clasp_offset', { rot: [-openAmount * 0.72, 0, 0] });
    const ventailFlap = makeMesh('collar_ventail_flap', makeRoundedBox(0.088 * S, 0.044 * S, 0.016 * S, 0.006 * S, 2, 2.4), matLeather);
    ventailFlap.position.set(0, -0.016 * S, 0.006 * S);
    const claspBuckle = makeMesh('collar_clasp_buckle', makeRoundedBox(0.034 * S, 0.030 * S, 0.014 * S, 0.005 * S, 2, 2.5), matBrass);
    claspBuckle.position.set(0.026 * S, -0.016 * S, 0.013 * S);
    const claspRivet = makeMesh('collar_clasp_rivet', new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.012 * S, 8), matBrass);
    claspRivet.rotation.x = Math.PI * 0.5;
    claspRivet.position.set(-0.026 * S, -0.016 * S, 0.013 * S);
    collarClaspOffset.add(ventailFlap, claspBuckle, claspRivet);

    // 4. Sculpted Half-Length Maille Sleeves with Rolled Leather & Brass Cuffs
    const sleeveSeg = lodSeg(16, 12);
    const sleeveProfile = [
        [L.rSleeveTop * 0.78, 0],
        [L.rSleeveTop, 0],
        [L.rSleeveTop * 0.96, -L.sleeveLen * 0.35],
        [L.rSleeveEnd * 1.04, -L.sleeveLen * 0.85],
        [L.rSleeveEnd, -L.sleeveLen],
        [L.rSleeveEnd * 0.76, -L.sleeveLen],
        [L.rSleeveTop * 0.78, 0]
    ];
    const cuffProfile = [
        [L.rSleeveEnd * 0.80, 0],
        [L.rSleeveEnd * 1.12, 0],
        [L.rSleeveEnd * 1.14, -0.032 * S],
        [L.rSleeveEnd * 0.80, -0.032 * S],
        [L.rSleeveEnd * 0.80, 0]
    ];
    const gambesonCuffProfile = [
        [L.rSleeveEnd * 0.70, 0],
        [L.rSleeveEnd * 0.94, 0],
        [L.rSleeveEnd * 0.90, -0.038 * S],
        [L.rSleeveEnd * 0.70, -0.038 * S],
        [L.rSleeveEnd * 0.70, 0]
    ];

    const sleeveGroups = [];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const sleeveHost = makeGroup(`sleeve_host_${side}`);
        sleeveHost.position.set(sgn * (L.shoulderX - 0.018 * S), L.shoulderY, 0.002 * S);
        sleeveHost.rotation.z = sgn * 0.42;
        hauberkGroup.add(sleeveHost);

        const sleeveMesh = markNamedPart(makeMesh(`maille_sleeve_${side}`, makeLatheProfile(sleeveProfile, sleeveSeg), matMaille));
        const cuffMesh = makeMesh(`sleeve_leather_cuff_${side}`, makeLatheProfile(cuffProfile, sleeveSeg), matLeather);
        cuffMesh.position.set(0, -L.sleeveLen + 0.022 * S, 0);

        const gambesonCuff = makeMesh(`gambeson_sleeve_cuff_${side}`, makeLatheProfile(gambesonCuffProfile, sleeveSeg), matGambeson);
        gambesonCuff.position.set(0, -L.sleeveLen - 0.004 * S, 0);

        const trimRing = makeMesh(`sleeve_brass_ring_${side}`, new THREE.TorusGeometry(L.rSleeveEnd * 1.10, 0.007 * S, 6, sleeveSeg), matBrass);
        trimRing.rotation.x = Math.PI * 0.5;
        trimRing.position.set(0, -L.sleeveLen + 0.016 * S, 0);

        const shoulderCap = makeMesh(`sleeve_shoulder_dome_${side}`, makeCurvedPatch(0.14 * S, 0.12 * S, 0.014 * S, 2.2 / S, 2.2 / S, { segX: 8, segY: 6, oval: 0.65 }), matMaille);
        shoulderCap.position.set(sgn * 0.022 * S, 0.018 * S, 0);
        shoulderCap.rotation.y = sgn * Math.PI * 0.5;
        shoulderCap.rotation.x = -0.35;

        sleeveHost.add(sleeveMesh, cuffMesh, gambesonCuff, trimRing, shoulderCap);
        sleeveGroups.push({ side, node: sleeveHost });
    }

    // 5. Optional Layered Shoulder Mantlet & Brass Besagew Rondels (Structure Knob)
    if (hasMantlet) {
        for (const [idx, zSign] of [1, -1].entries()) {
            const tag = zSign > 0 ? 'front' : 'back';
            const mantletGeo = makeCurvedPatch(0.32 * S * fitClearance, 0.135 * S, 0.015 * S, 2.1 / S, 0.9 / S, { segX: 10, segY: 6, oval: 0.45 });
            const mantletPanel = markNamedPart(makeMesh(`shoulder_mantlet_${tag}`, mantletGeo, matMaille));
            const chestSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.80, 0.012 * S);
            mantletPanel.position.set(0, L.torsoH * 0.81, chestSlice.cz + zSign * (chestSlice.rz + 0.004 * S));
            mantletPanel.rotation.y = zSign > 0 ? 0 : Math.PI;
            mantletPanel.rotation.x = -zSign * 0.22;
            hauberkGroup.add(mantletPanel);

            const mantletEdge = makeMesh(`mantlet_brass_edge_${idx + 1}`, makeRoundedBox(0.24 * S * fitClearance, 0.015 * S, 0.014 * S, 0.005 * S, 2, 2.4), matBrass);
            mantletEdge.position.set(0, L.torsoH * 0.745, chestSlice.cz + zSign * (chestSlice.rz + 0.014 * S));
            hauberkGroup.add(mantletEdge);
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rondelPts = [
                [0, -0.008 * S],
                [L.rRondel, -0.008 * S],
                [L.rRondel, 0.006 * S],
                [L.rRondel * 0.65, 0.016 * S],
                [0, 0.022 * S]
            ];
            const rondel = markNamedPart(makeMesh(`shoulder_rondel_${side}`, makeLatheProfile(rondelPts, 14), matBrass));
            const shSurf = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.79, sgn * 0.78, 0.018 * S);
            rondel.position.set(shSurf[0], shSurf[1], shSurf[2]);
            rondel.rotation.x = Math.PI * 0.5;
            rondel.rotation.z = -sgn * 0.72;
            hauberkGroup.add(rondel);

            const rondelBoss = makeMesh(`rondel_boss_${side}`, makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matDarkTrim);
            rondelBoss.position.set(shSurf[0] + sgn * 0.012 * S, shSurf[1], shSurf[2] + 0.012 * S);
            hauberkGroup.add(rondelBoss);
        }
    }

    // 6. Sculpted Knight's Belt Buckle, Hanging Tail, Asymmetric Hip Pouch & Sword Frog
    const waistFront = torsoSpec.evalOuterSurfaceAt(L.waistY, 0, 0.016 * S);
    const bucklePts = [
        [-0.036 * S, -0.034 * S], [0.036 * S, -0.034 * S],
        [0.036 * S, 0.034 * S], [-0.036 * S, 0.034 * S]
    ];
    const buckleHole = [
        [-0.020 * S, -0.018 * S], [0.020 * S, -0.018 * S],
        [0.020 * S, 0.018 * S], [-0.020 * S, 0.018 * S]
    ];
    const buckleFrame = markNamedPart(makeMesh('belt_buckle_frame', makeBeveledExtrude(bucklePts, 0.014 * S, 0.004 * S, { holes: [buckleHole], cornerRadius: 0.008 * S }), matBrass));
    buckleFrame.position.set(0, L.waistY, waistFront[2] + 0.004 * S);
    hauberkGroup.add(buckleFrame);

    const buckleProng = makeMesh('belt_buckle_prong', makeRoundedBox(0.038 * S, 0.009 * S, 0.009 * S, 0.003 * S, 2, 2.4), matBrass);
    buckleProng.position.set(0.006 * S, L.waistY, waistFront[2] + 0.014 * S);
    const beltKeeper = makeMesh('belt_keeper', makeRoundedBox(0.018 * S, 0.072 * S, 0.020 * S, 0.005 * S, 2, 2.4), matDarkTrim);
    beltKeeper.position.set(-0.056 * S, L.waistY, waistFront[2] - 0.004 * S);
    hauberkGroup.add(buckleProng, beltKeeper);

    const tailPts = [
        [-0.068 * S, L.waistY - 0.006 * S, waistFront[2] - 0.004 * S],
        [-0.088 * S, L.waistY - 0.075 * S, waistFront[2] + 0.016 * S],
        [-0.095 * S, L.waistY - 0.165 * S, waistFront[2] + 0.028 * S]
    ];
    const beltTail = makeMesh('belt_hanging_tail', makeTaperedTube(tailPts, [0.022 * S, 0.020 * S, 0.015 * S], 10, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 0, 1] }), matLeather);
    const beltTip = makeMesh('belt_tail_chape', makeRoundedBox(0.032 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.4), matBrass);
    beltTip.position.set(-0.095 * S, L.waistY - 0.172 * S, waistFront[2] + 0.028 * S);
    hauberkGroup.add(beltTail, beltTip);

    // Belt Perimeter Brass Rivets (Front & Back detail)
    for (const [idx, az] of [-0.65, 0.65, 2.45, -2.45].entries()) {
        const pt = torsoSpec.evalOuterSurfaceAt(L.waistY, az, 0.014 * S);
        const rivet = makeMesh(`belt_rivet_${idx + 1}`, new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.012 * S, 8), matBrass);
        rivet.position.set(pt[0], pt[1], pt[2]);
        rivet.rotation.x = Math.PI * 0.5;
        rivet.rotation.z = -az;
        hauberkGroup.add(rivet);
    }

    // Asymmetric Left-Hip Leather Pouch with Articulated Lid (openAmount)
    const pouchPos = torsoSpec.evalOuterSurfaceAt(L.waistY - 0.032 * S, 1.28, 0.026 * S);
    const pouchBody = markNamedPart(makeMesh('hip_pouch_body', makeRoundedBox(0.068 * S, 0.096 * S, 0.088 * S, 0.016 * S, 2, 2.4), matLeather));
    pouchBody.position.set(pouchPos[0], pouchPos[1] - 0.036 * S, pouchPos[2]);
    pouchBody.rotation.y = 0.25;
    hauberkGroup.add(pouchBody);

    for (const [idx, zOff] of [-0.022 * S, 0.022 * S].entries()) {
        const loop = makeMesh(`hip_pouch_loop_${idx + 1}`, makeRoundedBox(0.024 * S, 0.048 * S, 0.016 * S, 0.005 * S, 2, 2.3), matDarkTrim);
        loop.position.set(pouchPos[0] - 0.022 * S, pouchPos[1] + 0.016 * S, pouchPos[2] + zOff);
        hauberkGroup.add(loop);
    }

    const pouchFlapPivot = markNamedPart(mountPivotAtLocal('pouch_flap_pivot', hauberkGroup, [pouchPos[0] - 0.028 * S, pouchPos[1] + 0.014 * S, pouchPos[2]], {
        role: 'flap_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [0, 85] },
        defaultOpenRatio: openAmount
    }));
    const pouchFlapOffset = makeOffsetGroup(pouchFlapPivot, 'pouch_flap_offset', { rot: [0, 0, openAmount * 1.15] });
    const pouchFlap = makeMesh('hip_pouch_flap', makeRoundedBox(0.074 * S, 0.056 * S, 0.092 * S, 0.014 * S, 2, 2.4), matLeather);
    pouchFlap.position.set(0.030 * S, -0.022 * S, 0);
    const pouchClasp = makeMesh('hip_pouch_clasp', makeRoundedBox(0.014 * S, 0.024 * S, 0.024 * S, 0.004 * S, 2, 2.5), matBrass);
    pouchClasp.position.set(0.068 * S, -0.034 * S, 0);
    pouchFlapOffset.add(pouchFlap, pouchClasp);

    // Asymmetric Right-Hip Leather Sword-Frog & Suspension Rings
    const frogPos = torsoSpec.evalOuterSurfaceAt(L.waistY - 0.028 * S, -1.32, 0.018 * S);
    const frogBody = markNamedPart(makeMesh('scabbard_frog_body', makeRoundedBox(0.032 * S, 0.105 * S, 0.072 * S, 0.009 * S, 2, 2.4), matLeather));
    frogBody.position.set(frogPos[0], frogPos[1] - 0.032 * S, frogPos[2]);
    frogBody.rotation.z = -0.14;
    hauberkGroup.add(frogBody);

    for (const [idx, yOff] of [-0.010 * S, -0.062 * S].entries()) {
        const ring = makeMesh(`scabbard_frog_ring_${idx + 1}`, new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12), matBrass);
        ring.position.set(frogPos[0] - 0.014 * S, frogPos[1] + yOff, frogPos[2]);
        ring.rotation.y = Math.PI * 0.5;
        hauberkGroup.add(ring);
    }

    // 7. Localized Emissive Belt Rune Charm (core_pivot, <= 10% Night Accent)
    const charmPos = torsoSpec.evalOuterSurfaceAt(L.waistY, 0.42, 0.022 * S);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', hauberkGroup, [charmPos[0], charmPos[1] - 0.032 * S, charmPos[2] + 0.006 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-18, 18] },
        idleMotion: { swayAmpDeg: 6, swayHz: 0.9 }
    }));
    const charmBezel = makeMesh('belt_charm_bezel', makeRoundedBox(0.034 * S, 0.044 * S, 0.016 * S, 0.007 * S, 2, 2.5), matBrass);
    const charmCore = makeMesh('belt_charm_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), 0.14), matEmissive, false);
    charmCore.position.set(0, 0, 0.008 * S);
    corePivot.add(charmBezel, charmCore);

    // 8. Back-3/4 Tailored Detail: Rear Leather Gusset & Lace-Up Ties
    const backMid = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.54, Math.PI, 0.008 * S);
    const backGusset = makeMesh('back_gusset_panel', makeRoundedBox(0.095 * S, 0.24 * S, 0.018 * S, 0.006 * S, 2, 2.4), matLeather);
    backGusset.position.set(0, L.torsoH * 0.56, backMid[2] - 0.002 * S);
    hauberkGroup.add(backGusset);

    for (let i = 0; i < 4; i++) {
        const yTie = L.torsoH * (0.42 + i * 0.09);
        const tiePt = torsoSpec.evalOuterSurfaceAt(yTie, Math.PI, 0.016 * S);
        const tie = makeMesh(`back_lace_tie_${i + 1}`, makeRoundedBox(0.072 * S, 0.012 * S, 0.012 * S, 0.004 * S, 2, 2.4), matBrass);
        tie.position.set(0, yTie, tiePt[2] - 0.004 * S);
        hauberkGroup.add(tie);
    }

    // 9. Optional Cross-Chest Baldric Strap & Heraldic Medallion (Structure Knob)
    if (hasBaldric) {
        const baldricStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, -0.58, 0.016 * S);
        const baldricEnd = torsoSpec.evalOuterSurfaceAt(L.waistY + 0.01 * S, 1.05, 0.018 * S);
        const baldricGeo = makeTorsoConformedStrap(torsoSpec, baldricStart, baldricEnd, {
            mode: 'cross_chest',
            inBackMountSpace: false,
            clearance: 0.044 * S * fitClearance,
            strapWidth: 0.044 * S,
            strapThick: 0.011 * S
        });
        const baldricMesh = markNamedPart(makeMesh('cross_chest_baldric', baldricGeo, matLeather));
        hauberkGroup.add(baldricMesh);

        // Heraldic Brass Medallion on Upper-Left Chest with Circular Canvas Decal
        const medPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0.28, 0.024 * S);
        const medPts = [
            [0, -0.008 * S],
            [L.rMedallion, -0.008 * S],
            [L.rMedallion, 0.008 * S],
            [L.rMedallion * 0.88, 0.012 * S],
            [0, 0.012 * S]
        ];
        const medallion = markNamedPart(makeMesh('heraldic_chest_medallion', makeLatheProfile(medPts, 18), matBrass));
        medallion.position.set(medPt[0], medPt[1], medPt[2]);
        medallion.rotation.x = Math.PI * 0.5;
        medallion.rotation.z = -0.26;
        hauberkGroup.add(medallion);

        const decalSize = L.rMedallion * 1.62;
        mountSurfaceDecal('heraldic_medallion_decal', medallion, matHeraldryDecal, [decalSize, decalSize], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: false,
            parent: medallion
        });

        const baldricBuckle = makeMesh('baldric_chest_buckle', makeRoundedBox(0.056 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.5), matBrass);
        const bklPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.48, 0.52, 0.026 * S);
        baldricBuckle.position.set(bklPt[0], bklPt[1], bklPt[2]);
        baldricBuckle.rotation.y = 0.45;
        baldricBuckle.rotation.z = -0.58;
        hauberkGroup.add(baldricBuckle);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'cape_gear',
        envelope: { fitClearance, torsoH: Number(L.torsoH.toFixed(4)) }
    });
    addSocket('hip_sheath_r', hauberkGroup, [frogPos[0] - 0.02 * S, frogPos[1] - 0.04 * S, frogPos[2]], [0.22, 0, -0.18], {
        accepts: ['weapon_melee']
    });

    addAutoCollider([gambesonMesh, mailleTorsoMesh, beltMesh], {
        name: 'col_hauberk_torso',
        type: 'box',
        parentNode: animGroup,
        pad: 0.015 * S,
        layer: 'equipment'
    });
    for (const sObj of sleeveGroups) {
        addAutoCollider([sObj.node], {
            name: `col_sleeve_${sObj.side}`,
            type: 'capsule',
            parentNode: sObj.node,
            pad: 0.01 * S,
            layer: 'equipment'
        });
    }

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