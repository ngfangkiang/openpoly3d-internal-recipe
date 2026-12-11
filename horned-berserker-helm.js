// Asset: horned_berserker_helm | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (helmet) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Features: Double-walled spangenhelm, hinged spectacle visor, asymmetric curved horns, skinned war-plume

export const meta = {
    id: 'horned_berserker_helm',
    name: 'Horned Berserker Helm',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.44,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'articulated_visor'],
    sceneTags: ['helmet', 'wearable', 'viking', 'berserker', 'nordic', 'armor'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'iron_berserker',
            options: ['iron_berserker', 'valkyrie_bronze', 'frost_jarl']
        },
        fitClearance: {
            type: 'number',
            group: 'proportion',
            default: 1.05,
            min: 0.95,
            max: 1.2,
            step: 0.05
        },
        hornSpan: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.75,
            max: 1.35,
            step: 0.1
        },
        openAmount: {
            type: 'number',
            group: 'state',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.2
        },
        hasWarPlume: {
            type: 'boolean',
            group: 'structure',
            default: true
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
            label: 'Iron Berserker',
            values: { colorway: 'iron_berserker', fitClearance: 1.05, hornSpan: 1.0, openAmount: 0.0, hasWarPlume: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Raider Compact',
            values: { colorway: 'iron_berserker', fitClearance: 0.95, hornSpan: 0.75, openAmount: 0.8, hasWarPlume: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Valkyrie Warlord',
            values: { colorway: 'valkyrie_bronze', fitClearance: 1.15, hornSpan: 1.35, openAmount: 0.0, hasWarPlume: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Frost Jarl Runes',
            values: { colorway: 'frost_jarl', fitClearance: 1.05, hornSpan: 1.1, openAmount: 0.2, hasWarPlume: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Visor Champion',
            values: { colorway: 'valkyrie_bronze', fitClearance: 1.1, hornSpan: 1.25, openAmount: 0.6, hasWarPlume: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['nordic_round_shield', 'berserker_bearded_axe', 'fur_shoulder_mantle', 'viking_war_horn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, rand,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeTaperedTube, makeLatheProfile, makeCurvedPatch,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_berserker', 'valkyrie_bronze', 'frost_jarl'], 'iron_berserker');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.2, 1.05);
    const hornSpan = clamp(options.hornSpan, 0.75, 1.35, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasWarPlume = options.hasWarPlume !== undefined ? Boolean(options.hasWarPlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, hornSpan, openAmount, hasWarPlume, nightMode, scale: S });

    const PALETTES = {
        iron_berserker: {
            steel: '#525964',
            trim: '#D4A24C',
            ironDark: '#3A414A',
            horn: '#E8DCC4',
            leather: '#5A3A22',
            plume: '#C93B4B',
            emissive: '#FF9E2C'
        },
        valkyrie_bronze: {
            steel: '#8C6239',
            trim: '#E3B860',
            ironDark: '#3F342C',
            horn: '#F2E7D3',
            leather: '#4E2F1B',
            plume: '#FFF6E5',
            emissive: '#FF9E2C'
        },
        frost_jarl: {
            steel: '#6E7F91',
            trim: '#B8C4D0',
            ironDark: '#2E3742',
            horn: '#D8E3EC',
            leather: '#3E3630',
            plume: '#2F6FD6',
            emissive: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_berserker;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'dwarf_veteran'
    });
    const clr = evalWearableClearance('helmet', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headCenterY: -0.42 * S * 0.48,
        innerRx: (clr.innerRx || 0.20) * S,
        innerRz: (clr.innerRz || 0.20) * S,
        wallThick: 0.022 * S,
        expandBase: 1.09 * fitClearance,
        crownExpand: 1.13 * fitClearance,
        sideExpand: 1.09 * fitClearance,
        backExpand: 1.11 * fitClearance,
        visorRelY: 0.42 * S * 0.06,
        visorRelZ: 0.42 * S * 0.03,
        trunnionX: (clr.innerRx || 0.20) * S * 1.13,
        hornLen: 0.26 * S * hornSpan,
        rHornBase: 0.042 * S,
        rHornTip: 0.008 * S,
        rRivet: 0.011 * S,
        rBand: 0.015 * S,
        maxVisorDeg: 75,
        hasWarPlume: hasWarPlume ? 1 : 0
    });

    const helmCfg = {
        style: 'combat_helm',
        expand: L.expandBase,
        crownExpand: L.crownExpand,
        sideExpand: L.sideExpand,
        backExpand: L.backExpand,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 20,
        faceBotElevDeg: -36,
        chinGuard: false,
        browPeak: 0.016 * S,
        browOverhang: 0.016 * S,
        crownRidge: 0.018 * S,
        cheekDropDeg: 26,
        napeDropDeg: 26,
        napeFlare: 0.022 * S,
        rimBevel: 0.008 * S
    };

    const matSteel = makeMat('mat_helm_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_helm_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matIronDark = makeMat('mat_helm_iron_dark', 'metal_hardware', {
        color: pal.ironDark,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matHorn = makeMat('mat_helm_horn', 'organic_skin', {
        color: pal.horn,
        roughness: 0.56,
        metalness: 0.03,
        microKind: 'horn_bone',
        aoMode: 'warm'
    });
    const matLeather = makeMat('mat_helm_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.74,
        metalness: 0.03,
        microKind: 'leather',
        aoMode: 'warm'
    });
    const matPlume = makeMat('mat_helm_plume', 'cloth_accent', {
        color: pal.plume,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matEmissive = makeMat('mat_helm_emissive', 'emissive_core', {
        color: pal.emissive,
        roughness: 0.12,
        metalness: 0.12,
        emissive: pal.emissive,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_helm_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.fillStyle = '#2B3038';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.emissive;
        ctx.lineWidth = w * 0.048;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOut * 0.58);
        ctx.lineTo(cx, cy + rOut * 0.58);
        ctx.moveTo(cx - rOut * 0.36, cy - rOut * 0.24);
        ctx.lineTo(cx, cy - rOut * 0.58);
        ctx.lineTo(cx + rOut * 0.36, cy - rOut * 0.24);
        ctx.moveTo(cx - rOut * 0.34, cy + rOut * 0.16);
        ctx.lineTo(cx + rOut * 0.34, cy - rOut * 0.08);
        ctx.moveTo(cx - rOut * 0.34, cy - rOut * 0.08);
        ctx.lineTo(cx + rOut * 0.34, cy + rOut * 0.16);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.30,
        metalness: 0.32,
        emissive: pal.emissive,
        emissiveIntensity: nightMode ? 0.85 : 0.10,
        dayEmissive: pal.emissive,
        dayEmissiveIntensity: 0.10,
        nightEmissive: pal.emissive,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_berserker;
        if (matByName.mat_helm_steel) matByName.mat_helm_steel.color.set(p.steel);
        if (matByName.mat_helm_trim) matByName.mat_helm_trim.color.set(p.trim);
        if (matByName.mat_helm_iron_dark) matByName.mat_helm_iron_dark.color.set(p.ironDark);
        if (matByName.mat_helm_horn) matByName.mat_helm_horn.color.set(p.horn);
        if (matByName.mat_helm_leather) matByName.mat_helm_leather.color.set(p.leather);
        if (matByName.mat_helm_plume) matByName.mat_helm_plume.color.set(p.plume);
        if (matByName.mat_helm_emissive) {
            matByName.mat_helm_emissive.color.set(p.emissive);
            setDayEmissive(matByName.mat_helm_emissive, p.emissive, 0.22);
            setNightEmissive(matByName.mat_helm_emissive, p.emissive, 1.45);
        }
        if (matByName.mat_helm_rune_decal) {
            setDayEmissive(matByName.mat_helm_rune_decal, p.emissive, 0.10);
            setNightEmissive(matByName.mat_helm_rune_decal, p.emissive, 0.85);
        }
    });

    const evalShellPt = (azDeg, elDeg, extraOff = 0) => {
        const p0 = evalVinylHeadPoint(L.headH, azDeg, elDeg, 0);
        const mag = Math.hypot(p0[0], p0[1], p0[2]) || 1;
        const absAz = Math.abs(azDeg);
        const rz = absAz > 90 ? L.backExpand : L.expandBase;
        const off = L.wallThick * 0.65 + extraOff;
        return [
            p0[0] * L.sideExpand + (p0[0] / mag) * off,
            L.headCenterY + p0[1] * L.crownExpand + (p0[1] / mag) * off,
            p0[2] * rz + (p0[2] / mag) * off
        ];
    };

    // 1. Primary Helmet Shell + Recessed Padded Leather Liner
    const domeMesh = markNamedPart(makeMesh('helm_dome_shell', makeHelmetShell(L.headH, helmCfg), matSteel));
    domeMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(domeMesh);

    const linerMesh = makeMesh('helm_inner_liner', makeHelmetShell(L.headH, {
        ...helmCfg,
        expand: L.expandBase - 0.032,
        crownExpand: L.crownExpand - 0.032,
        sideExpand: L.sideExpand - 0.032,
        backExpand: L.backExpand - 0.032,
        wallThick: 0.010 * S,
        browOverhang: 0.004 * S,
        napeFlare: 0.006 * S
    }), matLeather);
    linerMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(linerMesh);

    // 2. Spangenhelm Structural Bands (Brow Coronal, Sagittal Crest, Transverse Rib)
    const browPts = [];
    for (let i = 0; i < 16; i++) {
        const az = (i / 16) * 360 - 180;
        const el = Math.abs(az) < 60 ? 22 : 16;
        browPts.push(evalShellPt(az, el, 0.009 * S));
    }
    animGroup.add(markNamedPart(makeMesh(
        'helm_brow_band',
        makeTaperedTube(browPts, L.rBand, 32, 8, { closed: true, profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0] }),
        matTrim
    )));

    const crestPts = [];
    const crestAngles = [24, 42, 62, 82, 90, 102, 122, 144, 166];
    for (const ang of crestAngles) {
        const az = ang <= 90 ? 0 : 180;
        const el = ang <= 90 ? ang : 180 - ang;
        crestPts.push(evalShellPt(az, el, 0.014 * S));
    }
    animGroup.add(markNamedPart(makeMesh(
        'helm_sagittal_crest',
        makeTaperedTube(crestPts, [0.014 * S, 0.019 * S, 0.022 * S, 0.022 * S, 0.020 * S, 0.019 * S, 0.017 * S, 0.015 * S, 0.012 * S], 20, 8, { profile: 'd_trim', aspect: 1.45, normalHint: [1, 0, 0] }),
        matTrim
    )));

    const transPts = [
        evalShellPt(-90, 26, 0.010 * S),
        evalShellPt(-90, 52, 0.011 * S),
        evalShellPt(-90, 74, 0.012 * S),
        evalShellPt(0, 90, 0.014 * S),
        evalShellPt(90, 74, 0.012 * S),
        evalShellPt(90, 52, 0.011 * S),
        evalShellPt(90, 26, 0.010 * S)
    ];
    animGroup.add(makeMesh(
        'helm_transverse_band',
        makeTaperedTube(transPts, 0.014 * S, 18, 8, { profile: 'd_trim', aspect: 1.3 }),
        matIronDark
    ));

    // Crown Apex Finial (Top-Down Focal Detail)
    const apexPt = evalShellPt(0, 90, 0.008 * S);
    const crownFinial = markNamedPart(makeMesh('helm_crown_finial', makeLatheProfile([
        [0, 0],
        [0.044 * S, 0],
        [0.036 * S, 0.016 * S],
        [0.020 * S, 0.028 * S],
        [0.016 * S, 0.046 * S],
        [0.006 * S, 0.062 * S],
        [0, 0.068 * S]
    ], 12), matTrim));
    crownFinial.position.set(apexPt[0], apexPt[1], apexPt[2]);
    animGroup.add(crownFinial);

    // Forehead & Rear Medallion Bosses + Nordic Rune Decals
    const frontBossPt = evalShellPt(0, 24, 0.012 * S);
    const frontBoss = markNamedPart(makeMesh('helm_forehead_boss', makeRoundedBox(0.068 * S, 0.068 * S, 0.022 * S, 0.014 * S, 2, 2.5), matTrim));
    frontBoss.position.set(frontBossPt[0], frontBossPt[1], frontBossPt[2]);
    animGroup.add(frontBoss);
    mountSurfaceDecal('helm_front_rune_decal', frontBoss, matRuneDecal, [0.056 * S, 0.056 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const rearBossPt = evalShellPt(180, 14, 0.010 * S);
    const rearBoss = makeMesh('helm_rear_boss', makeRoundedBox(0.062 * S, 0.062 * S, 0.020 * S, 0.012 * S, 2, 2.5), matIronDark);
    rearBoss.position.set(rearBossPt[0], rearBossPt[1], rearBossPt[2]);
    animGroup.add(rearBoss);
    mountSurfaceDecal('helm_rear_rune_decal', rearBoss, matRuneDecal, [0.050 * S, 0.050 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Rear Lamellar Nape Guard + Leather Tie Strap (Back-3/4 Polish)
    const napePt = evalShellPt(180, -18, 0.012 * S);
    const napePlate = markNamedPart(makeMesh('helm_nape_guard', makeCurvedPatch(0.18 * S, 0.085 * S, 0.014 * S, 1.8, 0.4, { segX: 10, segY: 4 }), matIronDark));
    napePlate.position.set(napePt[0], napePt[1] - 0.015 * S, napePt[2] - 0.008 * S);
    napePlate.rotation.set(0.24, Math.PI, 0);
    animGroup.add(napePlate);

    const napeTrim = makeMesh('helm_nape_trim', makeCurvedPatch(0.19 * S, 0.024 * S, 0.016 * S, 1.8, 0.2, { segX: 10, segY: 2 }), matTrim);
    napeTrim.position.set(napePt[0], napePt[1] - 0.052 * S, napePt[2] - 0.018 * S);
    napeTrim.rotation.set(0.24, Math.PI, 0);
    animGroup.add(napeTrim);

    const napeStrap = makeMesh('helm_nape_strap', makeRoundedBox(0.036 * S, 0.058 * S, 0.016 * S, 0.005 * S, 2, 2.3), matLeather);
    napeStrap.position.set(napePt[0], napePt[1] + 0.018 * S, napePt[2] - 0.010 * S);
    napeStrap.rotation.x = 0.2;
    animGroup.add(napeStrap);

    // 3. Asymmetric Sculpted Berserker Horns (+X Pristine Left Horn, -X Battle-Notched Right Horn with War Ring)
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const isNotched = sgn < 0;
        const basePt = evalShellPt(sgn * 84, 30, -0.010 * S);
        const sockDir = new THREE.Vector3(sgn * 0.92, 0.34, 0.14).normalize();
        const sockQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), sockDir);

        const socketMesh = markNamedPart(makeMesh(`helm_horn_socket_${tag}`, makeLatheProfile([
            [0, -0.015 * S],
            [0.056 * S, -0.015 * S],
            [0.058 * S, 0.008 * S],
            [0.048 * S, 0.024 * S],
            [0.052 * S, 0.038 * S],
            [0.044 * S, 0.048 * S],
            [0, 0.048 * S]
        ], 12), matTrim));
        socketMesh.position.set(basePt[0], basePt[1], basePt[2]);
        socketMesh.quaternion.copy(sockQuat);
        animGroup.add(socketMesh);

        const span = L.hornLen;
        const tipScale = isNotched ? 0.86 : 1.0;
        const hornPts = [
            [basePt[0] - sgn * 0.012 * S, basePt[1] - 0.004 * S, basePt[2]],
            [basePt[0] + sgn * 0.075 * span, basePt[1] + 0.035 * span, basePt[2] + 0.025 * span],
            [basePt[0] + sgn * 0.155 * span, basePt[1] + 0.095 * span, basePt[2] + 0.068 * span],
            [basePt[0] + sgn * 0.215 * span * tipScale, basePt[1] + 0.185 * span * tipScale, basePt[2] + 0.105 * span * tipScale],
            [basePt[0] + sgn * 0.235 * span * tipScale, basePt[1] + 0.285 * span * tipScale, basePt[2] + 0.118 * span * tipScale],
            [basePt[0] + sgn * 0.205 * span * tipScale, basePt[1] + 0.370 * span * tipScale, basePt[2] + 0.095 * span * tipScale]
        ];
        const hornRadii = isNotched
            ? [L.rHornBase, L.rHornBase * 0.86, L.rHornBase * 0.68, L.rHornBase * 0.48, L.rHornBase * 0.30, L.rHornBase * 0.20]
            : [L.rHornBase, L.rHornBase * 0.85, L.rHornBase * 0.65, L.rHornBase * 0.44, L.rHornBase * 0.24, L.rHornTip];
        const hornMesh = markNamedPart(makeMesh(
            `helm_horn_${tag}`,
            makeTaperedTube(hornPts, hornRadii, 16, 10, { capEnds: true }),
            matHorn
        ));
        hornMesh.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(hornMesh);

        // Mid-horn forged collar band
        const bandPt = hornPts[2];
        const bandTan = new THREE.Vector3(
            hornPts[3][0] - hornPts[1][0],
            hornPts[3][1] - hornPts[1][1],
            hornPts[3][2] - hornPts[1][2]
        ).normalize();
        const bandQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), bandTan);
        const rBandOuter = L.rHornBase * 0.76;
        const hornBand = makeMesh(`horn_band_${tag}`, makeLatheProfile([
            [0, -0.014 * S],
            [rBandOuter, -0.014 * S],
            [rBandOuter + 0.004 * S, 0],
            [rBandOuter, 0.014 * S],
            [0, 0.014 * S]
        ], 10), isNotched ? matTrim : matLeather);
        hornBand.position.set(bandPt[0], bandPt[1], bandPt[2]);
        hornBand.quaternion.copy(bandQuat);
        animGroup.add(hornBand);

        // Hero Asymmetry: Battle-mend iron ring on right horn; braided leather cuff on left horn
        if (isNotched) {
            const trophyRing = makeMesh('horn_trophy_ring_r', new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14), matIronDark);
            trophyRing.position.set(bandPt[0] - 0.008 * S, bandPt[1] - 0.030 * S, bandPt[2] + 0.004 * S);
            trophyRing.rotation.set(0.15, 0.4, 0.2);
            animGroup.add(trophyRing);

            const tipCapPt = hornPts[5];
            const tipCap = makeMesh('horn_mend_cap_r', makeRoundedBox(0.022 * S, 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.2), matTrim);
            tipCap.position.set(tipCapPt[0], tipCapPt[1] - 0.006 * S, tipCapPt[2]);
            animGroup.add(tipCap);
        } else {
            const wrapPt = hornPts[1];
            const wrapBand = makeMesh('horn_leather_wrap_l', makeLatheProfile([
                [0, -0.016 * S],
                [L.rHornBase * 0.94, -0.016 * S],
                [L.rHornBase * 0.98, 0],
                [L.rHornBase * 0.94, 0.016 * S],
                [0, 0.016 * S]
            ], 10), matLeather);
            wrapBand.position.set(wrapPt[0], wrapPt[1], wrapPt[2]);
            wrapBand.quaternion.copy(sockQuat);
            animGroup.add(wrapBand);
        }

        // Temple Trunnion Pivot Bosses + Cheek Border Guards
        const trunnionBoss = markNamedPart(makeMesh(`helm_trunnion_boss_${tag}`, makeLatheProfile([
            [0, -0.018 * S],
            [0.026 * S, -0.018 * S],
            [0.028 * S, 0.008 * S],
            [0.020 * S, 0.018 * S],
            [0, 0.020 * S]
        ], 10), matTrim));
        trunnionBoss.position.set(sgn * L.trunnionX, L.headCenterY + L.visorRelY, L.visorRelZ);
        trunnionBoss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(trunnionBoss);

        const cheekPt = evalShellPt(sgn * 66, -18, 0.010 * S);
        const cheekTrim = makeMesh(`helm_cheek_trim_${tag}`, makeRoundedBox(0.022 * S, 0.095 * S, 0.056 * S, 0.008 * S, 2, 2.4), matTrim);
        cheekTrim.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
        cheekTrim.rotation.set(0.12, sgn * 0.35, -sgn * 0.10);
        animGroup.add(cheekTrim);

        // Colliders wrapping angled horns (OBB rot)
        addCollider({
            name: `col_horn_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [
                (hornPts[1][0] + hornPts[4][0]) * 0.5,
                (hornPts[1][1] + hornPts[4][1]) * 0.5,
                (hornPts[1][2] + hornPts[4][2]) * 0.5
            ],
            rot: [0.22, -sgn * 0.32, sgn * 0.62],
            halfExtents: [0.055 * S, 0.17 * span, 0.055 * S],
            layer: 'equipment'
        });
        void idx;
    }

    // 4. Articulated Hinged War-Visor (visor_pivot -> visor_open_offset)
    const visorPivot = markNamedPart(mountPivotAtLocal(
        'visor_pivot',
        animGroup,
        [0, L.headCenterY + L.visorRelY, L.visorRelZ],
        {
            role: 'helmet_visor',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-L.maxVisorDeg, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const visorOpenRad = -openAmount * (L.maxVisorDeg * Math.PI / 180);
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', { rot: [visorOpenRad, 0, 0] });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'combat_goggle',
        visorThick: 0.018 * S,
        domeBulge: 0.014 * S,
        keelRidge: 0.012 * S,
        noseNotch: 0.014 * S,
        pivotOrigin: [0, L.visorRelY, L.visorRelZ]
    });
    const visorPlate = markNamedPart(makeMesh('helm_visor_plate', visorGeo, matIronDark));
    visorOffset.add(visorPlate);

    const noseFrontZ = L.innerRz * 1.18 - L.visorRelZ;
    const nasalGuard = markNamedPart(makeMesh(
        'visor_nasal_guard',
        makeRoundedBox(0.032 * S, 0.115 * S, 0.024 * S, 0.008 * S, 2, 2.4, 0.72),
        matTrim
    ));
    nasalGuard.position.set(0, -0.025 * S, noseFrontZ + 0.010 * S);
    nasalGuard.rotation.x = -0.10;
    visorOffset.add(nasalGuard);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeArm = makeStrutBetween(
            `visor_hinge_arm_${tag}`,
            [sgn * L.trunnionX, 0, 0],
            [sgn * L.trunnionX * 0.86, 0.004 * S, noseFrontZ * 0.78],
            [0.010 * S, 0.009 * S],
            matTrim,
            { embed: 0.016 * S, radialSeg: 8, parent: visorOffset }
        );
        void hingeArm;

        const browArc = makeMesh(
            `visor_brow_arch_${tag}`,
            makeTaperedTube([
                [sgn * 0.014 * S, 0.032 * S, noseFrontZ + 0.008 * S],
                [sgn * 0.068 * S, 0.042 * S, noseFrontZ - 0.004 * S],
                [sgn * 0.118 * S, 0.024 * S, noseFrontZ - 0.032 * S]
            ], [0.012 * S, 0.013 * S, 0.009 * S], 10, 6, { profile: 'd_trim', aspect: 1.25 }),
            matTrim
        );
        visorOffset.add(browArc);

        const runeGem = makeMesh(
            `visor_rune_inlay_${tag}`,
            makeRoundedBox(0.028 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.3),
            matEmissive,
            false
        );
        runeGem.position.set(sgn * 0.062 * S, 0.038 * S, noseFrontZ + 0.002 * S);
        runeGem.rotation.set(0, sgn * 0.28, -sgn * 0.14);
        visorOffset.add(runeGem);
    }

    // 5. Optional Articulated Skinned War-Plume (crest_plume_pivot -> plume_1..3_bone)
    if (hasWarPlume) {
        const plumeBase = evalShellPt(180, 66, 0.014 * S);
        const plumeMount = markNamedPart(makeMesh(
            'plume_socket_mount',
            makeRoundedBox(0.044 * S, 0.056 * S, 0.072 * S, 0.012 * S, 2, 2.4),
            matTrim
        ));
        plumeMount.position.set(plumeBase[0], plumeBase[1] + 0.010 * S, plumeBase[2]);
        plumeMount.rotation.x = -0.35;
        animGroup.add(plumeMount);

        const plumePivot = markNamedPart(mountPivotAtLocal(
            'crest_plume_pivot',
            animGroup,
            [plumeBase[0], plumeBase[1] + 0.028 * S, plumeBase[2] - 0.010 * S],
            {
                role: 'crest_plume',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-20, 35], z: [-25, 25] }
            }
        ));

        const plumePts = [
            [0, 0, 0],
            [0, 0.055 * S, -0.075 * S],
            [0, 0.040 * S, -0.175 * S],
            [0, -0.035 * S, -0.255 * S],
            [0, -0.135 * S, -0.305 * S]
        ];
        const plumeRadii = [0.024 * S, 0.036 * S, 0.040 * S, 0.030 * S, 0.011 * S];
        makeSkinnedTube('crest_plume_mesh', plumePts, plumeRadii, matPlume, {
            boneCount: 3,
            bonePrefix: 'plume',
            parent: plumePivot,
            pinRoot: true,
            tubularSeg: 14,
            radialSeg: 8,
            profile: 'ribbon',
            aspect: 1.45,
            normalHint: [0, 1, 0]
        });

        const plumeClasp = makeMesh('plume_clasp_ring', makeLatheProfile([
            [0, -0.012 * S],
            [0.030 * S, -0.012 * S],
            [0.034 * S, 0],
            [0.030 * S, 0.012 * S],
            [0, 0.012 * S]
        ], 10), matIronDark);
        plumeClasp.position.set(0, 0.015 * S, -0.022 * S);
        plumeClasp.rotation.x = -0.92;
        plumePivot.add(plumeClasp);
    }

    // 6. Tertiary Rivet Ring (Chunky 1.8x Hardware Around Brow Band)
    const rivetAzimuths = [-145, -108, -46, -24, 24, 46, 108, 145];
    for (const [rIdx, az] of rivetAzimuths.entries()) {
        const el = Math.abs(az) < 60 ? 22 : 16;
        const rPt = evalShellPt(az, el, 0.018 * S);
        const rivet = makeMesh(`helm_rivet_${rIdx}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matTrim);
        rivet.position.set(rPt[0], rPt[1], rPt[2]);
        animGroup.add(rivet);
    }

    // 7. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_helm_dome',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.02 * S, 0],
        radius: L.innerRx * 1.24,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_helm_visor',
        type: 'box',
        parentNode: visorPivot,
        center: [0, -0.01 * S, noseFrontZ * 0.72],
        halfExtents: [L.innerRx * 0.92, 0.075 * S, 0.065 * S],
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