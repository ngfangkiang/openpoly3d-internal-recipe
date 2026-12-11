// Asset: great_helm_crusader | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Crusader Great Helm with conformal inner shell, hinged cross visor, optional crown circlet & 3-bone plume.

export const meta = {
    id: 'great_helm_crusader',
    name: 'Crusader Great Helm',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'hide_hair'
    },
    affordances: ['equippable_head', 'hinged_visor', 'plumed_crest'],
    sceneTags: ['helmet', 'medieval', 'crusader', 'knight', 'paladin', 'wearable'],
    region: ['medieval_europe'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'templar_gold',
            options: ['templar_gold', 'hospitaller_iron', 'teutonic_ivory']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.05, min: 0.95, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasCrestPlume: { type: 'boolean', group: 'structure', default: true },
        hasCrownBand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Templar Knight',
            values: { colorway: 'templar_gold', fitClearance: 1.05, openAmount: 0.0, hasCrestPlume: true, hasCrownBand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Squire Barrel',
            values: { colorway: 'hospitaller_iron', fitClearance: 0.95, openAmount: 0.0, hasCrestPlume: false, hasCrownBand: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Master',
            values: { colorway: 'teutonic_ivory', fitClearance: 1.15, openAmount: 0.0, hasCrestPlume: true, hasCrownBand: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Vigil Visor Up',
            values: { colorway: 'hospitaller_iron', fitClearance: 1.05, openAmount: 0.8, hasCrestPlume: true, hasCrownBand: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crowned Crusader',
            values: { colorway: 'templar_gold', fitClearance: 1.1, openAmount: 0.2, hasCrestPlume: false, hasCrownBand: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['paladin_kite_shield', 'templar_broad_sword', 'heraldic_knight_cape', 'medieval_tabard_armor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeHelmetShell, makeHelmetVisor, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['templar_gold', 'hospitaller_iron', 'teutonic_ivory'], 'templar_gold');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.2, 1.05);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasCrestPlume = options.hasCrestPlume !== undefined ? Boolean(options.hasCrestPlume) : true;
    const hasCrownBand = options.hasCrownBand !== undefined ? Boolean(options.hasCrownBand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasCrestPlume, hasCrownBand, nightMode, scale: S });

    const PALETTES = {
        templar_gold: {
            steel: '#B8C4D0',
            brass: '#D4A24C',
            iron: '#3A414A',
            leather: '#5A3A22',
            plume: '#C93B4B',
            gem: '#FF9E2C',
            crossBg: '#FFF6E5'
        },
        hospitaller_iron: {
            steel: '#525964',
            brass: '#C6B38E',
            iron: '#2B3038',
            leather: '#4B3220',
            plume: '#EEF5FB',
            gem: '#00E5FF',
            crossBg: '#2B3038'
        },
        teutonic_ivory: {
            steel: '#E4DFD3',
            brass: '#D9A74A',
            iron: '#343A42',
            leather: '#684428',
            plume: '#2F6FD6',
            gem: '#FF3B6B',
            crossBg: '#FFF6E5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.templar_gold;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'paladin_knight'
    });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const rInner = Math.max(0.185 * S, (clr.innerRx || 0.19 * S));
    const rOuter = rInner + 0.022 * S;
    const headCenterY = -headH * 0.48;
    const crownBaseY = headCenterY + headH * 0.36;
    const crownTopY = headCenterY + headH * 0.56;
    const visorPivotY = headCenterY + headH * 0.09;
    const visorPivotZ = 0.018 * S;

    const L = strictLayout({
        S,
        headH,
        headCenterY,
        rInner,
        rOuter,
        rCrown: rOuter * 0.96,
        rBrow: rOuter * 1.035,
        crownBaseY,
        crownTopY,
        visorPivotY,
        visorPivotZ,
        visorFrontZ: rOuter + 0.024 * S,
        rRivet: 0.0085 * S,
        rVent: 0.0065 * S,
        rTrunnion: 0.022 * S,
        rTorse: 0.068 * S,
        shellExpand: 1.06 * fitClearance
    });

    const matSteel = makeMat('mat_helm_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_helm_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_helm_iron', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.46,
        metalness: 0.44,
        hdrMetalness: 0.72
    });
    const matLeather = makeMat('mat_helm_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.76,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matPlume = makeMat('mat_helm_plume', 'cloth_accent', {
        color: pal.plume,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_helm_gem', 'emissive_core', {
        color: pal.gem,
        roughness: 0.12,
        metalness: 0.14,
        emissive: pal.gem,
        emissiveIntensity: nightMode ? 1.45 : 0.08,
        dayEmissive: pal.gem,
        dayEmissiveIntensity: 0.08,
        nightEmissive: pal.gem,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matOcularGlow = makeMat('mat_helm_ocular_glow', 'emissive_core', {
        color: pal.gem,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.gem,
        emissiveIntensity: nightMode ? 1.35 : 0.0,
        dayEmissive: '#14171D',
        dayEmissiveIntensity: 0.0,
        nightEmissive: pal.gem,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matCrownDecal = makeCanvasDecal('mat_helm_crown_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = pal.crossBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        // Crusader Cross Pattee
        ctx.fillStyle = pal.plume;
        const arm = r * 0.68;
        const innerW = r * 0.14;
        const outerW = r * 0.30;
        for (let i = 0; i < 4; i++) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(i * Math.PI * 0.5);
            ctx.beginPath();
            ctx.moveTo(-innerW, 0);
            ctx.lineTo(-outerW, -arm);
            ctx.lineTo(outerW, -arm);
            ctx.lineTo(innerW, 0);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.13, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.38,
        metalness: 0.22
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.templar_gold;
        if (matByName.mat_helm_steel) matByName.mat_helm_steel.color.set(p.steel);
        if (matByName.mat_helm_brass) matByName.mat_helm_brass.color.set(p.brass);
        if (matByName.mat_helm_iron) matByName.mat_helm_iron.color.set(p.iron);
        if (matByName.mat_helm_leather) matByName.mat_helm_leather.color.set(p.leather);
        if (matByName.mat_helm_plume) matByName.mat_helm_plume.color.set(p.plume);
        if (matByName.mat_helm_gem) {
            matByName.mat_helm_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_helm_gem, p.gem, 0.08);
            setNightEmissive(matByName.mat_helm_gem, p.gem, 1.45);
        }
        if (matByName.mat_helm_ocular_glow) {
            matByName.mat_helm_ocular_glow.color.set(p.gem);
            setDayEmissive(matByName.mat_helm_ocular_glow, '#14171D', 0.0);
            setNightEmissive(matByName.mat_helm_ocular_glow, p.gem, 1.35);
        }
    });

    // 1. Primary Conformal Helmet Shell (watertight double-walled, host-clearance safe)
    const helmCfg = {
        style: 'combat_helm',
        expand: L.shellExpand,
        crownExpand: L.shellExpand * 1.08,
        sideExpand: L.shellExpand * 1.04,
        backExpand: L.shellExpand * 1.06,
        wallThick: 0.018 * S,
        faceOpenHalfWDeg: 52,
        faceTopElevDeg: 28,
        faceBotElevDeg: -34,
        chinGuard: true,
        browPeak: 0.012 * S,
        browOverhang: 0.010 * S,
        napeFlare: 0.016 * S
    };
    const helmShell = markNamedPart(makeMesh('helm_shell', makeHelmetShell(L.headH, helmCfg), matSteel));
    helmShell.position.set(0, L.headCenterY, 0);
    animGroup.add(helmShell);

    // 2. Iconic Crusader Flat-Top / Sugarloaf Crown Cap + Brow & Nape Reinforcement Bands
    const crownProfile = [
        [0, L.crownTopY],
        [L.rCrown * 0.72, L.crownTopY - 0.004 * S],
        [L.rCrown * 0.94, L.crownTopY - 0.020 * S],
        [L.rCrown * 1.01, L.crownBaseY + 0.015 * S],
        [L.rCrown * 0.98, L.crownBaseY - 0.010 * S],
        [0, L.crownBaseY - 0.010 * S]
    ];
    const crownCap = markNamedPart(makeMesh('helm_crown_cap', makeLatheProfile(crownProfile, 24), matSteel));
    animGroup.add(crownCap);

    // Top-down Heraldry Emblem Decal seated cleanly on the flat crown cap
    mountSurfaceDecal('helm_heraldry_decal', crownCap, matCrownDecal, [L.rCrown * 1.12, L.rCrown * 1.12], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    // Reinforced brass brow band encircling the crown transition
    const browRingProfile = [
        [L.rBrow * 0.94, L.crownBaseY + 0.022 * S],
        [L.rBrow * 1.01, L.crownBaseY + 0.020 * S],
        [L.rBrow * 1.02, L.crownBaseY - 0.016 * S],
        [L.rBrow * 0.94, L.crownBaseY - 0.018 * S]
    ];
    const browBand = markNamedPart(makeMesh('helm_brow_band', makeLatheProfile(browRingProfile, 24), matBrass));
    animGroup.add(browBand);

    // Lower rolled neck/gorget reinforcement rim
    const lowerRimY = L.headCenterY - L.headH * 0.41;
    const lowerRimGeo = new THREE.TorusGeometry(L.rOuter * 0.95, 0.012 * S, 10, 24);
    lowerRimGeo.rotateX(Math.PI * 0.5);
    const lowerRim = markNamedPart(makeMesh('helm_lower_rim', lowerRimGeo, matBrass));
    lowerRim.position.set(0, lowerRimY, -0.008 * S);
    animGroup.add(lowerRim);

    // Rear occipital keel reinforcement strip (back_34 detail)
    const backKeel = markNamedPart(makeMesh(
        'helm_back_keel',
        makeRoundedBox(0.042 * S, L.headH * 0.72, 0.036 * S, 0.009 * S, 2, 2.4),
        matBrass
    ));
    backKeel.position.set(0, L.headCenterY + 0.01 * S, -L.rOuter * 0.96);
    animGroup.add(backKeel);

    // Inner quilted leather liner collar + chin strap buckles
    const linerGeo = new THREE.TorusGeometry(L.rInner * 0.94, 0.018 * S, 8, 20);
    linerGeo.rotateX(Math.PI * 0.5);
    const innerLiner = markNamedPart(makeMesh('helm_inner_liner', linerGeo, matLeather));
    innerLiner.position.set(0, lowerRimY + 0.018 * S, -0.006 * S);
    animGroup.add(innerLiner);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strap = makeMesh(
            `helm_strap_${tag}`,
            makeRoundedBox(0.022 * S, 0.068 * S, 0.012 * S, 0.004 * S, 2, 2.3),
            matLeather
        );
        strap.position.set(sgn * (L.rInner * 0.88), lowerRimY + 0.016 * S, 0.04 * S);
        strap.rotation.z = sgn * 0.14;
        animGroup.add(strap);
    }

    // Chunky brass perimeter rivets around brow band (8 rivets for stylized vinyl silhouette)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rivet = makeMesh(`helm_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(
            Math.sin(ang) * (L.rBrow * 1.01),
            L.crownBaseY + 0.002 * S,
            Math.cos(ang) * (L.rBrow * 1.01)
        );
        animGroup.add(rivet);
    }

    // 3. Articulated Hinged Crusader Faceplate / Visor (Zeroed Rest Pose + Offset Sink)
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'helmet_visor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const openAngleRad = openAmount * (78 * Math.PI / 180);
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [-openAngleRad, 0, 0] });

    // Conformal armored visor plate sealed to helmCfg aperture
    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorThick: 0.016 * S,
        domeBulge: 0.015 * S,
        keelRidge: 0.018 * S,
        pivotOrigin: [0, L.visorPivotY - L.headCenterY, L.visorPivotZ]
    });
    const visorPlate = markNamedPart(makeMesh('visor_plate', visorGeo, matSteel));
    visorOffset.add(visorPlate);

    // Iconic Crusader Raised Brass Cross on Faceplate (vertical nasal + horizontal ocular bar)
    const frontLocalZ = L.visorFrontZ - L.visorPivotZ;
    const crossVert = markNamedPart(makeMesh(
        'visor_cross_vert',
        makeRoundedBox(0.036 * S, L.headH * 0.56, 0.024 * S, 0.006 * S, 2, 2.3),
        matBrass
    ));
    crossVert.position.set(0, -0.055 * S, frontLocalZ + 0.006 * S);
    visorOffset.add(crossVert);

    const crossHoriz = markNamedPart(makeMesh(
        'visor_cross_horiz',
        makeRoundedBox(L.rOuter * 1.38, 0.034 * S, 0.022 * S, 0.006 * S, 2, 2.3),
        matBrass
    ));
    crossHoriz.position.set(0, 0.008 * S, frontLocalZ - 0.004 * S);
    visorOffset.add(crossHoriz);

    const crossBoss = markNamedPart(makeMesh(
        'visor_cross_boss',
        makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)),
        matBrass
    ));
    crossBoss.scale.set(1.0, 1.0, 0.55);
    crossBoss.position.set(0, 0.008 * S, frontLocalZ + 0.016 * S);
    visorOffset.add(crossBoss);

    // Recessed dark ocular eye slits + localized night-mode ocular embers
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const slit = makeMesh(
            `visor_slit_${tag}`,
            makeRoundedBox(0.072 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.2),
            matIron
        );
        slit.position.set(sgn * 0.068 * S, 0.008 * S, frontLocalZ + 0.003 * S);
        slit.rotation.y = sgn * 0.24;
        visorOffset.add(slit);

        const eyeGlow = makeMesh(
            `visor_eye_glow_${tag}`,
            makeRoundedBox(0.054 * S, 0.007 * S, 0.008 * S, 0.002 * S, 2, 2.2),
            matOcularGlow,
            false
        );
        eyeGlow.position.set(sgn * 0.068 * S, 0.008 * S, frontLocalZ + 0.010 * S);
        eyeGlow.rotation.y = sgn * 0.24;
        visorOffset.add(eyeGlow);

        // 3 perforated breather vents per lower cheek plate
        for (let v = 0; v < 3; v++) {
            const vent = makeMesh(
                `visor_vent_${tag}_${v + 1}`,
                new THREE.CylinderGeometry(L.rVent, L.rVent, 0.016 * S, 8),
                matIron
            );
            vent.rotation.x = Math.PI * 0.5;
            vent.rotation.z = -sgn * 0.28;
            vent.position.set(
                sgn * (0.052 + v * 0.026) * S,
                (-0.078 - (v % 2) * 0.022) * S,
                frontLocalZ - 0.006 * S - v * 0.009 * S
            );
            visorOffset.add(vent);
        }

        // Temple trunnion hinge bosses bridging visor into helmet shell
        const trunnion = markNamedPart(makeMesh(
            `visor_trunnion_${tag}`,
            new THREE.CylinderGeometry(L.rTrunnion, L.rTrunnion * 1.08, 0.028 * S, 12),
            matBrass
        ));
        trunnion.rotation.z = Math.PI * 0.5;
        trunnion.position.set(sgn * (L.rOuter * 1.01), 0, 0);
        visorOffset.add(trunnion);
    }

    // Asymmetric left-brow purity/heraldic wax seal pin (hero storytelling accent)
    const sealPin = makeMesh('visor_seal_pin', new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.012 * S, 10), matPlume);
    sealPin.rotation.x = Math.PI * 0.5;
    sealPin.rotation.z = -0.35;
    sealPin.position.set(0.095 * S, 0.044 * S, frontLocalZ - 0.018 * S);
    visorOffset.add(sealPin);

    // 4. Optional Heraldic Crown Circlet & Fleur-de-Lis Finials (structure knob)
    if (hasCrownBand) {
        const crownBandY = L.crownTopY - 0.012 * S;
        const circletGeo = new THREE.TorusGeometry(L.rCrown * 0.94, 0.014 * S, 10, 24);
        circletGeo.rotateX(Math.PI * 0.5);
        const circlet = markNamedPart(makeMesh('crown_circlet_ring', circletGeo, matBrass));
        circlet.position.set(0, crownBandY, 0);
        animGroup.add(circlet);

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            const finial = makeMesh(
                `crown_finial_${i + 1}`,
                makeRoundedBox(0.026 * S, 0.052 * S, 0.014 * S, 0.005 * S, 2, 2.3, 0.72),
                matBrass
            );
            finial.position.set(
                Math.sin(ang) * (L.rCrown * 0.95),
                crownBandY + 0.028 * S,
                Math.cos(ang) * (L.rCrown * 0.95)
            );
            finial.rotation.y = ang;
            animGroup.add(finial);
        }

        const frontGem = markNamedPart(makeMesh(
            'crown_front_gem',
            makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)),
            matGem,
            false
        ));
        frontGem.scale.set(0.95, 1.15, 0.65);
        frontGem.position.set(0, crownBandY + 0.010 * S, L.rCrown * 1.02);
        animGroup.add(frontGem);
    }

    // 5. Optional Articulated 3-Bone Plumed Crest (structure knob)
    if (hasCrestPlume) {
        const torseGeo = new THREE.TorusGeometry(L.rTorse, 0.020 * S, 10, 18);
        torseGeo.rotateX(Math.PI * 0.5);
        const torse = markNamedPart(makeMesh('crest_torse_ring', torseGeo, matPlume));
        torse.position.set(0, L.crownTopY + 0.006 * S, -0.010 * S);
        animGroup.add(torse);

        const holderCup = markNamedPart(makeMesh(
            'crest_holder_cup',
            makeLatheProfile([
                [0, 0],
                [0.032 * S, 0],
                [0.038 * S, 0.024 * S],
                [0.028 * S, 0.044 * S],
                [0, 0.044 * S]
            ], 12),
            matBrass
        ));
        holderCup.position.set(0, L.crownTopY - 0.006 * S, -0.010 * S);
        animGroup.add(holderCup);

        const crestPlumePivot = markNamedPart(makeBonePivot(
            'crest_plume_pivot',
            animGroup,
            [0, L.crownTopY + 0.028 * S, -0.010 * S],
            {
                role: 'crest_plume',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-28, 28], z: [-24, 24] }
            }
        ));

        const plumePts = [
            [0, -0.010 * S, 0],
            [0, 0.085 * S, -0.045 * S],
            [0, 0.105 * S, -0.155 * S],
            [0, 0.035 * S, -0.265 * S],
            [0, -0.095 * S, -0.320 * S]
        ];
        const plumeRadii = [0.022 * S, 0.046 * S, 0.052 * S, 0.038 * S, 0.012 * S];
        const plumeRig = makeSkinnedTube('crest_plume_tail', plumePts, plumeRadii, matPlume, {
            boneCount: 3,
            bonePrefix: 'plume',
            parent: crestPlumePivot,
            pinRoot: true,
            profile: 'ribbon',
            aspect: 1.45,
            normalHint: [0, 1, 0],
            tubularSeg: 16,
            radialSeg: 8
        });

        const plumeClasp = makeMesh(
            'crest_plume_clasp',
            makeRoundedBox(0.038 * S, 0.026 * S, 0.036 * S, 0.008 * S, 2, 2.4),
            matBrass
        );
        plumeClasp.position.set(0, 0.035 * S, -0.020 * S);
        plumeRig.bones[0].add(plumeClasp);
    }

    // 6. Mandatory Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });

    addCollider({
        name: 'col_helm_main',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.02 * S, 0],
        halfExtents: [L.rOuter * 1.06, L.headH * 0.56, L.rOuter * 1.08],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_helm_visor',
        type: 'box',
        parentNode: visorPivot,
        center: [0, -0.04 * S, frontLocalZ],
        halfExtents: [L.rOuter * 0.78, L.headH * 0.30, 0.045 * S],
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