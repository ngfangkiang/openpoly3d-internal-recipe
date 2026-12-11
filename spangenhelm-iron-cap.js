// Asset: spangenhelm_iron_cap | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (helmet) | Rig: hinge_mechanism | Pivot: attach-point
// Primary: conical-dome spangenhelm shell + 4 radial spangen straps + brow hoop + nasal + hinged cheek guards

export const meta = {
    id: 'spangenhelm_iron_cap',
    name: 'Spangenhelm Iron Cap',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'articulated_cheek_guards'],
    sceneTags: ['helmet', 'spangenhelm', 'medieval', 'viking', 'iron', 'wearable', 'armor'],
    region: ['europe', 'nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'forged_iron',
            options: ['forged_iron', 'gilded_varangian', 'blackened_levy']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasNeckGuard: { type: 'boolean', group: 'structure', default: true },
        hasPlume: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Forged Iron Spangenhelm',
            values: { colorway: 'forged_iron', fitClearance: 1.0, scale: 1.0, openAmount: 0.0, hasNeckGuard: true, hasPlume: false, nightMode: false }
        },
        compact_min: {
            label: 'Light Levy Cap',
            values: { colorway: 'blackened_levy', fitClearance: 0.95, scale: 0.85, openAmount: 0.2, hasNeckGuard: false, hasPlume: false, nightMode: false }
        },
        grand_max: {
            label: 'Gilded Varangian',
            values: { colorway: 'gilded_varangian', fitClearance: 1.1, scale: 1.15, openAmount: 0.0, hasNeckGuard: true, hasPlume: true, nightMode: false }
        },
        night_or_state: {
            label: 'Hearth Watch (Open)',
            values: { colorway: 'forged_iron', fitClearance: 1.05, scale: 1.0, openAmount: 0.6, hasNeckGuard: true, hasPlume: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Plumed Raider',
            values: { colorway: 'gilded_varangian', fitClearance: 1.0, scale: 1.05, openAmount: 0.8, hasNeckGuard: false, hasPlume: true, nightMode: false }
        }
    },
    relatedAssets: ['viking_round_shield', 'medieval_mail_coif', 'nordic_bearded_axe', 'iron_pauldron_mantle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeHelmetShell, evalVinylHeadPoint, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeBonePivot, makeSkinnedTube, registerJoint,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forged_iron', 'gilded_varangian', 'blackened_levy'], 'forged_iron');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasNeckGuard = options.hasNeckGuard !== undefined ? Boolean(options.hasNeckGuard) : true;
    const hasPlume = options.hasPlume !== undefined ? Boolean(options.hasPlume) : false;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, scale: S, openAmount, hasNeckGuard, hasPlume, nightMode });

    const PALETTES = {
        forged_iron: { iron: '#7C8591', trim: '#C6994A', leather: '#5A3A22', plume: '#C93B4B', gem: '#FF9E2C' },
        gilded_varangian: { iron: '#A8B4C2', trim: '#DFAF4E', leather: '#6E3B26', plume: '#2F6FD6', gem: '#FF9E2C' },
        blackened_levy: { iron: '#434A54', trim: '#8F98A3', leather: '#3F2B1D', plume: '#FFF6E5', gem: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.forged_iron;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('helmet', { headH, fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const L = strictLayout({
        S,
        headH,
        headCenterY: -headH * 0.48,
        fitClearance,
        expand: 0.022 * S * fitClearance,
        crownExpand: 0.038 * S * fitClearance,
        sideExpand: 0.022 * S * fitClearance,
        backExpand: 0.024 * S * fitClearance,
        wallThick: 0.014 * S,
        browElevDeg: 14,
        bandRadius: 0.013 * S,
        rRivet: 0.0085 * S,
        nasalLen: 0.115 * S,
        nasalW: 0.032 * S,
        cheekLen: 0.145 * S,
        cheekW: 0.088 * S,
        cheekThick: 0.011 * S,
        napeDrop: 0.115 * S,
        innerRx: (clr.innerRx || 0.175 * S),
        innerRz: (clr.innerRz || 0.185 * S)
    });

    const matIron = makeMat('mat_iron_plate', 'primary_surface', {
        color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_spangen_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_leather_liner', 'secondary_trim', {
        color: pal.leather, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'leather', weathering: 'subtle'
    });
    const matPlume = makeMat('mat_plume_hair', 'cloth_accent', {
        color: pal.plume, roughness: 0.84, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_rune_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.15,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.16,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.16,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matBrowDecal = makeCanvasDecal('mat_brow_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#2B241E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B85C';
        ctx.lineWidth = w * 0.065;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF0C2';
        ctx.lineWidth = w * 0.05;
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) / 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.18, cy + Math.sin(a) * r * 0.18);
            ctx.lineTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx.stroke();
        }
        ctx.fillStyle = '#E6B85C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
        if (matByName.mat_iron_plate) matByName.mat_iron_plate.color.set(p.iron);
        if (matByName.mat_spangen_trim) matByName.mat_spangen_trim.color.set(p.trim);
        if (matByName.mat_leather_liner) matByName.mat_leather_liner.color.set(p.leather);
        if (matByName.mat_plume_hair) matByName.mat_plume_hair.color.set(p.plume);
        if (matByName.mat_rune_gem) {
            matByName.mat_rune_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_rune_gem, p.gem, 0.16);
            setNightEmissive(matByName.mat_rune_gem, p.gem, 1.35);
        }
    });

    const evalDomePt = (azDeg, elDeg, extra = 0) => {
        const tCrown = Math.max(0, Math.min(1, (elDeg - L.browElevDeg) / (90 - L.browElevDeg)));
        const baseExp = L.expand + (L.crownExpand - L.expand) * (tCrown * tCrown);
        const pt = evalVinylHeadPoint(L.headH, azDeg, elDeg, baseExp + L.wallThick + extra);
        return [pt[0], pt[1] + L.headCenterY, pt[2]];
    };

    const helmCfg = {
        style: 'dome_helm',
        expand: L.expand,
        crownExpand: L.crownExpand,
        sideExpand: L.sideExpand,
        backExpand: L.backExpand,
        wallThick: L.wallThick,
        frontCutRatio: 0.14,
        sideCutRatio: 0.04,
        backCutRatio: -0.08,
        crownRidge: 0.015 * S,
        rimBevel: 0.005 * S
    };

    const domeMesh = markNamedPart(makeMesh('helm_dome_shell', makeHelmetShell(L.headH, helmCfg), matIron));
    domeMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(domeMesh);

    const browPts = [];
    const linerPts = [];
    const ringSegs = 28;
    for (let i = 0; i < ringSegs; i++) {
        const az = (i / ringSegs) * 360;
        const el = az > 110 && az < 250 ? 6 : 13;
        browPts.push(evalDomePt(az, el, 0.003 * S));
        const inPt = evalVinylHeadPoint(L.headH, az, el - 2, L.expand * 0.72);
        linerPts.push([inPt[0], inPt[1] + L.headCenterY, inPt[2]]);
    }

    const browBandMesh = markNamedPart(makeMesh('helm_brow_band', makeTaperedTube(browPts, L.bandRadius * 1.15, 36, 8, {
        profile: 'strap', aspect: 1.9, closed: true, normalHint: [0, 1, 0]
    }), matTrim));
    const linerRimMesh = makeMesh('helm_liner_rim', makeTaperedTube(linerPts, 0.010 * S, 28, 7, {
        profile: 'round', closed: true
    }), matLeather);
    animGroup.add(browBandMesh, linerRimMesh);

    const spangenAngles = [
        { tag: 'front', az: 0, elStart: 13 },
        { tag: 'back', az: 180, elStart: 6 },
        { tag: 'left', az: 90, elStart: 10 },
        { tag: 'right', az: -90, elStart: 10 }
    ];
    for (const sp of spangenAngles) {
        const pts = [];
        const steps = 9;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const el = sp.elStart + (89.5 - sp.elStart) * t;
            pts.push(evalDomePt(sp.az, el, 0.002 * S));
        }
        const strapGeo = makeTaperedTube(pts, [L.bandRadius * 1.12, L.bandRadius * 0.92], 14, 7, {
            profile: 'd_trim', aspect: 1.55, capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh(`spangen_band_${sp.tag}`, strapGeo, matTrim)));
    }

    const apexPt = evalDomePt(0, 90, -0.004 * S);
    const apexBossGeo = makeLatheProfile([
        [0, 0],
        [0.056 * S, 0],
        [0.052 * S, 0.014 * S],
        [0.036 * S, 0.026 * S],
        [0.024 * S, 0.032 * S],
        [0, 0.036 * S]
    ], 12);
    const apexBossMesh = markNamedPart(makeMesh('helm_apex_boss', apexBossGeo, matTrim));
    apexBossMesh.position.set(apexPt[0], apexPt[1], apexPt[2]);
    animGroup.add(apexBossMesh);

    const apexSpikeGeo = makeLatheProfile([
        [0, 0],
        [0.020 * S, 0],
        [0.016 * S, 0.014 * S],
        [0.007 * S, 0.044 * S],
        [0, 0.056 * S]
    ], 10);
    const apexSpikeMesh = makeMesh('helm_apex_spike', apexSpikeGeo, matIron);
    apexSpikeMesh.position.set(apexPt[0], apexPt[1] + 0.028 * S, apexPt[2]);
    animGroup.add(apexSpikeMesh);

    const apexGemMesh = makeMesh('helm_apex_gem', makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), matGem, false);
    apexGemMesh.position.set(apexPt[0], apexPt[1] + 0.024 * S, apexPt[2] + 0.024 * S);
    animGroup.add(apexGemMesh);

    const rivetGeo = makeLatheProfile([
        [0, 0],
        [L.rRivet, 0],
        [L.rRivet * 0.92, L.rRivet * 0.45],
        [L.rRivet * 0.52, L.rRivet * 0.78],
        [0, L.rRivet * 0.9]
    ], 8);
    const rivetAzimuths = [25, 65, 115, 155, 205, 245, 295, 335];
    for (let i = 0; i < rivetAzimuths.length; i++) {
        const az = rivetAzimuths[i];
        const el = az > 110 && az < 250 ? 6 : 13;
        const pR = evalDomePt(az, el, 0.006 * S);
        const rv = makeMesh(`brow_rivet_${i + 1}`, rivetGeo, matTrim);
        rv.position.set(pR[0], pR[1], pR[2]);
        rv.lookAt(pR[0] * 2, pR[1], pR[2] * 2);
        rv.rotateX(Math.PI * 0.5);
        animGroup.add(rv);
    }

    const nasalTopPt = evalDomePt(0, 14, 0.008 * S);
    const nasalBracket = makeMesh('helm_nasal_bracket', makeRoundedBox(0.072 * S, 0.032 * S, 0.018 * S, 0.005 * S, 2, 2.3), matTrim);
    nasalBracket.position.set(0, nasalTopPt[1] + 0.004 * S, nasalTopPt[2] - 0.004 * S);
    animGroup.add(nasalBracket);

    const nasalPts2D = [
        [-L.nasalW * 0.58, 0],
        [L.nasalW * 0.58, 0],
        [L.nasalW * 0.44, -L.nasalLen * 0.78],
        [0, -L.nasalLen],
        [-L.nasalW * 0.44, -L.nasalLen * 0.78]
    ];
    const nasalBar = markNamedPart(makeMesh('helm_nasal_guard', makeBeveledExtrude(nasalPts2D, 0.012 * S, 0.003 * S, {
        bevelSegments: 2, smoothBevel: true
    }), matIron));
    nasalBar.position.set(0, nasalTopPt[1] + 0.002 * S, nasalTopPt[2] + 0.006 * S);
    nasalBar.rotation.x = -0.10;
    animGroup.add(nasalBar);

    const browGem = makeMesh('helm_brow_gem', makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)), matGem, false);
    browGem.position.set(0, nasalTopPt[1] + 0.026 * S, nasalTopPt[2] + 0.005 * S);
    animGroup.add(browGem);

    mountSurfaceDecal('helm_brow_emblem_decal', nasalBracket, matBrowDecal, [0.026 * S, 0.026 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const cheekPts2D = [
        [-L.cheekW * 0.42, 0],
        [L.cheekW * 0.44, 0],
        [L.cheekW * 0.48, -L.cheekLen * 0.45],
        [L.cheekW * 0.24, -L.cheekLen * 0.92],
        [-L.cheekW * 0.16, -L.cheekLen],
        [-L.cheekW * 0.46, -L.cheekLen * 0.52]
    ];
    const cheekTrimPts2D = [
        [-L.cheekW * 0.47, 0.004 * S],
        [L.cheekW * 0.49, 0.004 * S],
        [L.cheekW * 0.53, -L.cheekLen * 0.45],
        [L.cheekW * 0.28, -L.cheekLen * 0.95],
        [-L.cheekW * 0.18, -L.cheekLen - 0.005 * S],
        [-L.cheekW * 0.51, -L.cheekLen * 0.52]
    ];
    const cheekOpenRad = openAmount * 0.55;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingePt = evalDomePt(sgn * 84, 8, -0.002 * S);
        const earPivot = markNamedPart(mountPivotAtLocal(`earflap_${side}_pivot`, animGroup, hingePt, {
            role: 'cheek_guard',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-5, 35] } : { z: [-35, 5] },
            defaultOpenRatio: openAmount
        }));

        const knuckle = makeMesh(`cheek_hinge_knuckle_${side}`, makeRoundedBox(0.022 * S, 0.024 * S, 0.044 * S, 0.006 * S, 2, 2.4), matTrim);
        knuckle.position.set(-sgn * 0.004 * S, 0.004 * S, 0);
        earPivot.add(knuckle);

        const cheekHost = makeOffsetGroup(earPivot, `earflap_${side}_offset`, { rot: [0, 0, sgn * cheekOpenRad] });

        const plate = markNamedPart(makeMesh(`cheek_plate_${side}`, makeBeveledExtrude(cheekPts2D, L.cheekThick, 0.003 * S, {
            axis: 'x', bevelSegments: 2, smoothBevel: true
        }), matIron));
        plate.position.set(sgn * 0.005 * S, -0.006 * S, 0.006 * S);
        plate.rotation.z = -sgn * 0.12;
        cheekHost.add(plate);

        const trimBorder = makeMesh(`cheek_trim_border_${side}`, makeBeveledExtrude(cheekTrimPts2D, L.cheekThick * 0.72, 0.0025 * S, {
            axis: 'x', bevelSegments: 2, smoothBevel: true
        }), matTrim);
        trimBorder.position.set(sgn * 0.001 * S, -0.006 * S, 0.006 * S);
        trimBorder.rotation.z = -sgn * 0.12;
        cheekHost.add(trimBorder);

        const leatherPad = makeMesh(`cheek_leather_pad_${side}`, makeRoundedBox(0.010 * S, L.cheekLen * 0.78, L.cheekW * 0.72, 0.003 * S, 2, 2.3), matLeather);
        leatherPad.position.set(-sgn * 0.007 * S, -L.cheekLen * 0.46, 0.004 * S);
        leatherPad.rotation.z = -sgn * 0.12;
        cheekHost.add(leatherPad);

        const rTop = makeMesh(`cheek_rivet_top_${side}`, rivetGeo, matTrim);
        rTop.position.set(sgn * 0.013 * S, -L.cheekLen * 0.25, 0.016 * S);
        rTop.rotation.z = -sgn * Math.PI * 0.5;
        const rBot = makeMesh(`cheek_rivet_bot_${side}`, rivetGeo, matTrim);
        rBot.position.set(sgn * 0.006 * S, -L.cheekLen * 0.72, 0.008 * S);
        rBot.rotation.z = -sgn * Math.PI * 0.5;
        cheekHost.add(rTop, rBot);

        if (side === 'r') {
            const strapTab = makeMesh('chin_strap_tab_r', makeRoundedBox(0.008 * S, 0.052 * S, 0.022 * S, 0.003 * S, 2, 2.3), matLeather);
            strapTab.position.set(-0.004 * S, -L.cheekLen * 0.96, 0.012 * S);
            strapTab.rotation.z = 0.28;
            const buckle = makeMesh('chin_buckle_r', makeRoundedBox(0.012 * S, 0.022 * S, 0.028 * S, 0.003 * S, 2, 2.3), matTrim);
            buckle.position.set(-0.009 * S, -L.cheekLen * 0.98, 0.014 * S);
            buckle.rotation.z = 0.28;
            cheekHost.add(strapTab, buckle);
        }

        addCollider({
            name: `col_cheek_${side}`,
            type: 'box',
            parentNode: earPivot,
            center: [sgn * 0.004 * S, -L.cheekLen * 0.5, 0.006 * S],
            halfExtents: [0.022 * S, L.cheekLen * 0.52, L.cheekW * 0.52],
            layer: 'equipment'
        });
    }

    if (hasNeckGuard) {
        const lameCount = 3;
        for (let i = 0; i < lameCount; i++) {
            const pts = [];
            const segs = 10;
            const el = 5 - i * 8;
            const outStep = i * 0.009 * S;
            for (let j = 0; j <= segs; j++) {
                const az = 122 + (j / segs) * 116;
                const p = evalDomePt(az, Math.max(-18, el), 0.004 * S + outStep);
                pts.push([p[0], p[1] - i * 0.026 * S, p[2] - i * 0.012 * S]);
            }
            const lameMesh = markNamedPart(makeMesh(`nape_lame_${i + 1}`, makeTaperedTube(pts, 0.014 * S, 16, 7, {
                profile: 'strap', aspect: 2.1, capEnds: true, normalHint: [0, 1, 0]
            }), i % 2 === 0 ? matIron : matTrim));
            animGroup.add(lameMesh);
        }
        const napeBackPts = [];
        for (let j = 0; j <= 8; j++) {
            const az = 128 + (j / 8) * 104;
            const p = evalDomePt(az, -6, -0.006 * S);
            napeBackPts.push([p[0], p[1] - 0.032 * S, p[2] - 0.004 * S]);
        }
        animGroup.add(makeMesh('nape_leather_backing', makeTaperedTube(napeBackPts, 0.018 * S, 12, 6, {
            profile: 'strap', aspect: 2.6, capEnds: true, normalHint: [0, 1, 0]
        }), matLeather));

        for (const sgn of [-1, 1]) {
            const pN = evalDomePt(180 + sgn * 42, -2, 0.010 * S);
            const nRiv = makeMesh(sgn > 0 ? 'nape_rivet_l' : 'nape_rivet_r', rivetGeo, matTrim);
            nRiv.position.set(pN[0], pN[1] - 0.028 * S, pN[2] - 0.012 * S);
            nRiv.rotation.x = -Math.PI * 0.5;
            animGroup.add(nRiv);
        }
    }

    if (hasPlume) {
        const socketCup = makeMesh('plume_socket_cup', makeLatheProfile([
            [0, 0],
            [0.024 * S, 0],
            [0.028 * S, 0.026 * S],
            [0.022 * S, 0.044 * S],
            [0, 0.046 * S]
        ], 10), matTrim);
        socketCup.position.set(apexPt[0], apexPt[1] + 0.024 * S, apexPt[2]);
        animGroup.add(socketCup);

        const plumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [apexPt[0], apexPt[1] + 0.062 * S, apexPt[2]], {
            role: 'plume_root',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-20, 20], z: [-20, 20] }
        }));

        const plumePts = [
            [0, 0, 0],
            [0, 0.065 * S, -0.045 * S],
            [0, 0.045 * S, -0.145 * S],
            [0, -0.055 * S, -0.235 * S],
            [0, -0.185 * S, -0.265 * S]
        ];
        const plumeRig = makeSkinnedTube('helm_horsehair_plume', plumePts, [0.022 * S, 0.036 * S, 0.040 * S, 0.030 * S, 0.010 * S], matPlume, {
            boneCount: 3,
            bonePrefix: 'plume_',
            parent: plumePivot,
            pinRoot: true,
            tubularSeg: 18,
            radialSeg: 8,
            profile: 'ribbon',
            aspect: 1.45,
            normalHint: [0, 1, 0]
        });
        for (const b of plumeRig.bones) {
            registerJoint(b, {
                role: 'cloth_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-25, 25], z: [-20, 20] }
            });
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });

    addAutoCollider([domeMesh, browBandMesh, nasalBar], {
        name: 'col_helm_dome',
        type: 'box',
        parentNode: animGroup,
        pad: 0.005 * S,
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