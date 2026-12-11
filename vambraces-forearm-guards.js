// Asset: vambraces_forearm_guards | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Articulated clamshell plate vambraces with quilted liner, hinged inner shell, brass buckles & optional elbow couter.

export const meta = {
    id: 'vambraces_forearm_guards',
    name: 'Vambraces Forearm Guards',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.22,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['equippable_forearm', 'hinged_clamshell', 'elbow_guard'],
    sceneTags: ['vambraces', 'forearm_guards', 'armor', 'wearable', 'medieval', 'paladin'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'paladin_steel',
            options: ['paladin_steel', 'obsidian_iron', 'elven_gilded']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasElbowCouter: { type: 'boolean', group: 'structure', default: true },
        hasRunicCore: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Paladin Plate',
            values: { colorway: 'paladin_steel', fitClearance: 1.0, scale: 1.0, hasElbowCouter: true, hasRunicCore: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Scout Bracer',
            values: { colorway: 'obsidian_iron', fitClearance: 0.9, scale: 0.85, hasElbowCouter: false, hasRunicCore: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Gilded Champion',
            values: { colorway: 'elven_gilded', fitClearance: 1.15, scale: 1.2, hasElbowCouter: true, hasRunicCore: true, openAmount: 0.2, nightMode: false }
        },
        night_or_state: {
            label: 'Night Clasp Open',
            values: { colorway: 'obsidian_iron', fitClearance: 1.05, scale: 1.0, hasElbowCouter: true, hasRunicCore: true, openAmount: 0.6, nightMode: true }
        },
        alt_silhouette: {
            label: 'Elven Runic Cuff',
            values: { colorway: 'elven_gilded', fitClearance: 1.0, scale: 1.05, hasElbowCouter: false, hasRunicCore: true, openAmount: 0.4, nightMode: false }
        }
    },
    relatedAssets: ['knight_pauldrons', 'plate_greaves', 'paladin_helm', 'aegis_kite_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLoftSurface, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['paladin_steel', 'obsidian_iron', 'elven_gilded'], 'paladin_steel');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const hasElbowCouter = options.hasElbowCouter !== undefined ? Boolean(options.hasElbowCouter) : true;
    const hasRunicCore = options.hasRunicCore !== undefined ? Boolean(options.hasRunicCore) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, scale: S, hasElbowCouter, hasRunicCore, openAmount, nightMode });

    const PALETTES = {
        paladin_steel: {
            plate: '#B8C4D0',
            trim: '#D4A24C',
            leather: '#5A3A22',
            liner: '#3B4252',
            core: '#00E5FF',
            motifBg: '#2F4368'
        },
        obsidian_iron: {
            plate: '#3A414A',
            trim: '#C98A3C',
            leather: '#3E271A',
            liner: '#5C2630',
            core: '#FF9E2C',
            motifBg: '#2A2F38'
        },
        elven_gilded: {
            plate: '#D6D9DF',
            trim: '#E3B857',
            leather: '#6E4726',
            liner: '#2E5B43',
            core: '#38F2B0',
            motifBg: '#244A39'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.paladin_steel;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });
    const hostFitScale = clamp((clr.collarHalfW || 0.24) / 0.24, 0.92, 1.15, 1.0);

    const L = strictLayout({
        S,
        fitClearance,
        hasElbowCouter,
        hasRunicCore,
        openAmount,
        guardLen: 0.28 * S,
        halfLen: 0.14 * S,
        rWrist: 0.044 * S * fitClearance * hostFitScale,
        rMid: 0.056 * S * fitClearance * hostFitScale,
        rElbow: 0.066 * S * fitClearance * hostFitScale,
        linerThick: 0.008 * S,
        plateThick: 0.012 * S,
        trimThick: 0.008 * S,
        keelBoost: 0.010 * S,
        hingeX: (0.056 * fitClearance * hostFitScale + 0.008 + 0.012 * 0.72) * S,
        hingeY: 0.078 * S,
        rHinge: 0.011 * S,
        buckleY: 0.072 * S,
        rRivet: 0.0065 * S,
        rGem: 0.017 * S
    });

    const matPlate = makeMat('mat_armor_plate', 'primary_surface', {
        color: pal.plate,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matLiner = makeMat('mat_padded_liner', 'cloth_accent', {
        color: pal.liner,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_rune_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.12,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHeraldryDecal = makeCanvasDecal('mat_heraldry_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, colorway === 'elven_gilded' ? 'elven_filigree' : 'medieval_heraldry', {
            bgColor: pal.motifBg,
            primaryColor: pal.trim,
            accentColor: '#FFF6E5'
        });
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.25
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.paladin_steel;
        if (matByName.mat_armor_plate) matByName.mat_armor_plate.color.set(p.plate);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.trim);
        if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
        if (matByName.mat_padded_liner) matByName.mat_padded_liner.color.set(p.liner);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(p.core);
            setDayEmissive(matByName.mat_rune_core, p.core, 0.25);
            setNightEmissive(matByName.mat_rune_core, p.core, 1.45);
        }
    });

    function buildArcWallProfile(rIn, rOut, startDeg, endDeg, steps, keelBoost = 0) {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const deg = startDeg + (endDeg - startDeg) * (i / steps);
            const rad = (deg * Math.PI) / 180;
            const centerWeight = Math.max(0, Math.cos(rad));
            const r = rOut + keelBoost * Math.pow(centerWeight, 3);
            pts.push([Math.sin(rad) * r, Math.cos(rad) * r]);
        }
        for (let i = steps; i >= 0; i--) {
            const deg = startDeg + (endDeg - startDeg) * (i / steps);
            const rad = (deg * Math.PI) / 180;
            pts.push([Math.sin(rad) * rIn, Math.cos(rad) * rIn]);
        }
        return pts;
    }

    function evalForearmR(t) {
        const tClamped = Math.max(0, Math.min(1, t));
        if (tClamped < 0.5) {
            const u = tClamped * 2;
            return L.rWrist + (L.rMid - L.rWrist) * Math.pow(u, 0.85);
        }
        const u = (tClamped - 0.5) * 2;
        return L.rMid + (L.rElbow - L.rMid) * Math.pow(u, 0.9);
    }

    function makeShellLoft(y0, y1, startDeg, endDeg, rInOff, rOutOff, keelBoost, arcSteps) {
        const t0 = (y0 + L.halfLen) / L.guardLen;
        const t1 = (y1 + L.halfLen) / L.guardLen;
        const tMid1 = t0 + (t1 - t0) * 0.35;
        const tMid2 = t0 + (t1 - t0) * 0.72;
        const stations = [
            { t: 0.0, profile: buildArcWallProfile(evalForearmR(t0) + rInOff, evalForearmR(t0) + rOutOff, startDeg, endDeg, arcSteps, keelBoost * 0.65) },
            { t: 0.35, profile: buildArcWallProfile(evalForearmR(tMid1) + rInOff, evalForearmR(tMid1) + rOutOff, startDeg, endDeg, arcSteps, keelBoost) },
            { t: 0.72, profile: buildArcWallProfile(evalForearmR(tMid2) + rInOff, evalForearmR(tMid2) + rOutOff, startDeg, endDeg, arcSteps, keelBoost * 1.05) },
            { t: 1.0, profile: buildArcWallProfile(evalForearmR(t1) + rInOff, evalForearmR(t1) + rOutOff, startDeg, endDeg, arcSteps, keelBoost * 0.75) }
        ];
        return makeLoftSurface(
            [[0, y0, 0], [0, y0 + (y1 - y0) * 0.5, 0], [0, y1, 0]],
            stations,
            { tubularSeg: lodSeg(14, 8), normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
        );
    }

    const arcSegs = lodSeg(12, 8);
    const rivetGeo = makeLatheProfile([
        [0, 0],
        [L.rRivet, 0],
        [L.rRivet * 0.92, L.rRivet * 0.48],
        [L.rRivet * 0.45, L.rRivet * 0.82],
        [0, L.rRivet * 0.92]
    ], lodSeg(10, 6));

    // ---- 1. Outer Cannon Shell (Primary +Z Armor) ----
    const outerGroup = markNamedPart(makeGroup('outer_cannon_group'));
    animGroup.add(outerGroup);

    const outerCannonGeo = makeShellLoft(
        -L.halfLen, L.halfLen, -92, 92,
        L.linerThick, L.linerThick + L.plateThick, L.keelBoost, arcSegs
    );
    const outerCannonMesh = markNamedPart(makeMesh('vambrace_outer_cannon', outerCannonGeo, matPlate));
    outerGroup.add(outerCannonMesh);

    const outerLinerGeo = makeShellLoft(
        -L.halfLen - 0.010 * S, L.halfLen + 0.010 * S, -88, 88,
        0, L.linerThick + 0.003 * S, 0, arcSegs
    );
    outerGroup.add(makeMesh('vambrace_outer_liner', outerLinerGeo, matLiner));

    const outerCuffWrist = makeMesh(
        'outer_cuff_wrist',
        makeShellLoft(-L.halfLen - 0.002 * S, -L.halfLen + 0.024 * S, -94, 94, L.linerThick + L.plateThick - 0.004 * S, L.linerThick + L.plateThick + L.trimThick, L.keelBoost * 0.55, arcSegs),
        matTrim
    );
    const outerCuffElbow = makeMesh(
        'outer_cuff_elbow',
        makeShellLoft(L.halfLen - 0.028 * S, L.halfLen + 0.003 * S, -94, 94, L.linerThick + L.plateThick - 0.004 * S, L.linerThick + L.plateThick + L.trimThick, L.keelBoost * 0.65, arcSegs),
        matTrim
    );
    outerGroup.add(outerCuffWrist, outerCuffElbow);

    // Layered Mid-Lame Armor Band (Big-Medium-Small step)
    const midLameGeo = makeShellLoft(
        -0.056 * S, 0.062 * S, -74, 74,
        L.linerThick + L.plateThick - 0.003 * S, L.linerThick + L.plateThick + 0.007 * S, L.keelBoost * 1.12, arcSegs
    );
    const midLameMesh = markNamedPart(makeMesh('vambrace_mid_lame', midLameGeo, matPlate));
    outerGroup.add(midLameMesh);

    // Central +Z Raised Keel Spine
    const spinePts = [
        [0, -L.halfLen + 0.018 * S, L.rWrist + L.linerThick + L.plateThick + L.keelBoost * 0.5],
        [0, 0, L.rMid + L.linerThick + L.plateThick + L.keelBoost * 1.15 + 0.004 * S],
        [0, L.halfLen - 0.018 * S, L.rElbow + L.linerThick + L.plateThick + L.keelBoost * 0.6]
    ];
    outerGroup.add(makeMesh('vambrace_keel_spine', makeTaperedTube(spinePts, [0.008 * S, 0.011 * S, 0.009 * S], 10, 6, { profile: 'd_trim' }), matTrim));

    // Upper Heraldic Shield Boss + Circular Decal
    const bossY = 0.088 * S;
    const bossZ = evalForearmR(0.81) + L.linerThick + L.plateThick + L.keelBoost * 0.82;
    const heraldryBoss = makeMesh('heraldry_boss', makeRoundedBox(0.054 * S, 0.054 * S, 0.016 * S, 0.006 * S, 2, 2.4), matTrim);
    heraldryBoss.position.set(0, bossY, bossZ);
    heraldryBoss.rotation.x = -0.10;
    outerGroup.add(heraldryBoss);
    mountSurfaceDecal('heraldry_crest_decal', heraldryBoss, matHeraldryDecal, [0.044 * S, 0.044 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: outerGroup
    });

    // Optional Center Runic Core Bezel + Spinning Core Pivot
    const midOuterZ = L.rMid + L.linerThick + L.plateThick + L.keelBoost * 1.12 + 0.007 * S;
    if (hasRunicCore) {
        const coreHousing = makeMesh('runic_core_housing', makeRoundedBox(0.044 * S, 0.056 * S, 0.018 * S, 0.006 * S, 2, 2.4), matTrim);
        coreHousing.position.set(0, -0.002 * S, midOuterZ);
        outerGroup.add(coreHousing);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', outerGroup, [0, -0.002 * S, midOuterZ + 0.010 * S], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
        gemGeo.scale(0.82, 1.25, 0.58);
        corePivot.add(makeMesh('runic_core_gem', gemGeo, matCore, false));
        addSocket('rune_fx', corePivot, [0, 0, L.rGem * 0.6], [0, 0, 0], { accepts: ['vfx_status'] });
    }

    // ---- 2. Twin Brass Barrel Hinges (-X Side) ----
    const hingeBarrelGeo = makeLatheProfile([
        [0, -0.020 * S],
        [L.rHinge, -0.020 * S],
        [L.rHinge * 1.08, -0.014 * S],
        [L.rHinge, 0],
        [L.rHinge * 1.08, 0.014 * S],
        [L.rHinge, 0.020 * S],
        [0, 0.020 * S]
    ], lodSeg(12, 8));
    const hingePinGeo = makeLatheProfile([
        [0, -0.025 * S],
        [L.rHinge * 0.52, -0.025 * S],
        [L.rHinge * 0.52, 0.025 * S],
        [0, 0.025 * S]
    ], lodSeg(10, 6));

    for (const [idx, yPos] of [-L.hingeY, L.hingeY].entries()) {
        const tag = idx === 0 ? 'bot' : 'top';
        const barrel = makeMesh(`hinge_barrel_${tag}`, hingeBarrelGeo, matTrim);
        barrel.position.set(-L.hingeX, yPos, 0);
        const pin = makeMesh(`hinge_pin_${tag}`, hingePinGeo, matPlate);
        pin.position.set(-L.hingeX, yPos, 0);
        const outerBridge = makeMesh(`hinge_outer_leaf_${tag}`, makeRoundedBox(0.024 * S, 0.032 * S, 0.016 * S, 0.004 * S, 2, 2.3), matTrim);
        outerBridge.position.set(-L.hingeX + 0.008 * S, yPos, 0.009 * S);
        outerGroup.add(barrel, pin, outerBridge);
    }

    // ---- 3. Hinged Inner Clamshell (-Z Side, Zeroed Pivot + OffsetGroup for openAmount) ----
    const clamshellPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.hingeX, 0, 0], {
        role: 'clamshell_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 95] }, defaultOpenRatio: openAmount
    }));
    const clamshellOffset = makeOffsetGroup(clamshellPivot, 'clamshell_open_offset', {
        rot: [0, openAmount * (Math.PI * 0.48), 0]
    });
    const innerLocal = makeGroup('inner_clamshell_local');
    innerLocal.position.set(L.hingeX, 0, 0);
    clamshellOffset.add(innerLocal);

    const innerPlateMesh = markNamedPart(makeMesh(
        'vambrace_inner_plate',
        makeShellLoft(-L.halfLen + 0.008 * S, L.halfLen - 0.008 * S, 96, 264, L.linerThick, L.linerThick + L.plateThick * 0.92, 0, arcSegs),
        matPlate
    ));
    const innerLinerMesh = makeMesh(
        'vambrace_inner_liner',
        makeShellLoft(-L.halfLen - 0.004 * S, L.halfLen + 0.004 * S, 98, 262, 0, L.linerThick + 0.003 * S, 0, arcSegs),
        matLiner
    );
    const innerCuffWrist = makeMesh(
        'inner_cuff_wrist',
        makeShellLoft(-L.halfLen + 0.006 * S, -L.halfLen + 0.026 * S, 95, 265, L.linerThick + L.plateThick * 0.65, L.linerThick + L.plateThick + L.trimThick * 0.85, 0, arcSegs),
        matTrim
    );
    const innerCuffElbow = makeMesh(
        'inner_cuff_elbow',
        makeShellLoft(L.halfLen - 0.028 * S, L.halfLen - 0.006 * S, 95, 265, L.linerThick + L.plateThick * 0.65, L.linerThick + L.plateThick + L.trimThick * 0.85, 0, arcSegs),
        matTrim
    );
    innerLocal.add(innerPlateMesh, innerLinerMesh, innerCuffWrist, innerCuffElbow);

    // Inner Hinge Leaf Bridges + Twin Leather Fastening Straps across -Z
    for (const [idx, yPos] of [-L.hingeY, L.hingeY].entries()) {
        const tag = idx === 0 ? 'bot' : 'top';
        const innerBridge = makeMesh(`hinge_inner_leaf_${tag}`, makeRoundedBox(0.024 * S, 0.030 * S, 0.016 * S, 0.004 * S, 2, 2.3), matTrim);
        innerBridge.position.set(-L.hingeX + 0.008 * S, yPos, -0.009 * S);
        innerLocal.add(innerBridge);
    }

    for (const [idx, yPos] of [-L.buckleY, L.buckleY].entries()) {
        const tag = idx === 0 ? 'bot' : 'top';
        const tY = (yPos + L.halfLen) / L.guardLen;
        const rStrap = evalForearmR(tY) + L.linerThick + L.plateThick + 0.004 * S;
        const strapPts = [];
        for (let k = 0; k <= 8; k++) {
            const deg = 102 + (258 - 102) * (k / 8);
            const rad = (deg * Math.PI) / 180;
            strapPts.push([Math.sin(rad) * rStrap, yPos, Math.cos(rad) * rStrap]);
        }
        innerLocal.add(makeMesh(`inner_leather_strap_${tag}`, makeTaperedTube(strapPts, 0.009 * S, 12, 6, { profile: 'strap', aspect: 0.42 }), matLeather));

        const strapKeeper = makeMesh(`inner_strap_keeper_${tag}`, makeRoundedBox(0.024 * S, 0.024 * S, 0.014 * S, 0.004 * S, 2, 2.3), matTrim);
        strapKeeper.position.set(0, yPos, -rStrap - 0.002 * S);
        innerLocal.add(strapKeeper);
    }

    // ---- 4. Closure Buckles (+X Side on Outer Cannon) ----
    for (const [idx, yPos] of [-L.buckleY, L.buckleY].entries()) {
        const tag = idx === 0 ? 'bot' : 'top';
        const tY = (yPos + L.halfLen) / L.guardLen;
        const rEdge = evalForearmR(tY) + L.linerThick + L.plateThick;

        const buckleTab = makeMesh(`clasp_leather_tab_${tag}`, makeRoundedBox(0.016 * S, 0.024 * S, 0.036 * S, 0.004 * S, 2, 2.3), matLeather);
        buckleTab.position.set(rEdge + 0.002 * S, yPos, 0.006 * S);
        const buckleFrame = makeMesh(`clasp_buckle_frame_${tag}`, makeRoundedBox(0.014 * S, 0.028 * S, 0.026 * S, 0.004 * S, 2, 2.4), matTrim);
        buckleFrame.position.set(rEdge + 0.008 * S, yPos, -0.002 * S);
        const buckleTongue = makeMesh(`clasp_buckle_pin_${tag}`, makeRoundedBox(0.008 * S, 0.006 * S, 0.022 * S, 0.002 * S, 2, 2.2), matPlate);
        buckleTongue.position.set(rEdge + 0.013 * S, yPos, -0.002 * S);
        outerGroup.add(buckleTab, buckleFrame, buckleTongue);
    }

    // ---- 5. Chunky Vinyl-Style Border Rivets ----
    const rivetCoords = [
        [-58, -0.108], [58, -0.108],
        [-64, 0.002], [64, 0.002],
        [-58, 0.108], [58, 0.108],
        [-32, -0.044], [32, -0.044]
    ];
    for (const [idx, pair] of rivetCoords.entries()) {
        const deg = pair[0];
        const yOff = pair[1] * S;
        const rad = (deg * Math.PI) / 180;
        const tY = (yOff + L.halfLen) / L.guardLen;
        const rSurf = evalForearmR(tY) + L.linerThick + L.plateThick + (Math.abs(yOff) < 0.06 * S ? 0.005 * S : 0.001 * S);
        const rivet = makeMesh(`armor_rivet_${idx + 1}`, rivetGeo, matTrim);
        rivet.position.set(Math.sin(rad) * rSurf, yOff, Math.cos(rad) * rSurf);
        rivet.rotation.set(Math.PI * 0.5, 0, -rad);
        outerGroup.add(rivet);
    }

    // ---- 6. Optional Articulated Elbow Couter + Asymmetric Fan Wing ----
    let couterPivot = null;
    if (hasElbowCouter) {
        const couterY = L.halfLen - 0.008 * S;
        const couterZ = L.rElbow + L.linerThick + L.plateThick * 0.55;
        couterPivot = markNamedPart(mountPivotAtLocal('couter_pivot', animGroup, [0, couterY, couterZ], {
            role: 'elbow_couter', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 25] }
        }));

        const couterDome = makeMesh(
            'elbow_couter_dome',
            makeCurvedPatch(0.118 * S, 0.098 * S, 0.014 * S, 0.44, 0.38, { segX: 10, segY: 8, oval: 0.92 }),
            matPlate
        );
        couterDome.position.set(0, 0.036 * S, 0.016 * S);
        couterDome.rotation.x = -0.26;

        const couterRim = makeMesh(
            'elbow_couter_rim',
            makeCurvedPatch(0.126 * S, 0.022 * S, 0.016 * S, 0.42, 0.14, { segX: 10, segY: 4, oval: 0.45 }),
            matTrim
        );
        couterRim.position.set(0, -0.002 * S, 0.014 * S);
        couterRim.rotation.x = -0.18;

        const couterCrest = makeMesh(
            'elbow_couter_crest',
            makeTaperedTube([[0, 0.004 * S, 0.022 * S], [0, 0.044 * S, 0.034 * S], [0, 0.078 * S, 0.012 * S]], [0.008 * S, 0.012 * S, 0.006 * S], 8, 6, { profile: 'd_trim' }),
            matTrim
        );

        // Asymmetric lateral fan wing on +X side
        const fanWing = makeMesh(
            'elbow_couter_fan_wing',
            makeCurvedPatch(0.064 * S, 0.072 * S, 0.011 * S, 0.28, 0.22, { segX: 8, segY: 6, oval: 0.88 }),
            matPlate
        );
        fanWing.position.set(0.068 * S, 0.032 * S, -0.016 * S);
        fanWing.rotation.set(-0.18, 0.95, -0.14);

        const fanTrim = makeMesh(
            'elbow_couter_fan_trim',
            makeRoundedBox(0.020 * S, 0.046 * S, 0.014 * S, 0.004 * S, 2, 2.3),
            matTrim
        );
        fanTrim.position.set(0.056 * S, 0.032 * S, -0.006 * S);
        fanTrim.rotation.y = 0.78;

        couterPivot.add(couterDome, couterRim, couterCrest, fanWing, fanTrim);
        addAutoCollider([couterDome, fanWing], { name: 'col_elbow_couter', type: 'box', parentNode: couterPivot, pad: 0.004 * S, layer: 'equipment' });
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addAutoCollider([outerCannonMesh, midLameMesh], { name: 'col_vambrace_outer', type: 'capsule', parentNode: animGroup, axis: 'y', pad: 0.005 * S, layer: 'equipment' });
    addAutoCollider([innerPlateMesh], { name: 'col_vambrace_inner', type: 'box', parentNode: clamshellPivot, pad: 0.004 * S, layer: 'equipment' });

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