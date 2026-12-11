// Asset: plumed_centurion_helm | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi Roman Centurion Galea with double-walled helmet shell, articulated cheek guards, and skinned horsehair crest plume.
// Supports transverse & longitudinal crest modes, host-envelope fit clearance, heraldic brow decal, and localized night gem glow.

export const meta = {
    id: 'plumed_centurion_helm',
    name: 'Plumed Centurion Helm',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.32,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'hinged_cheekguards', 'swaying_plume'],
    sceneTags: ['helmet', 'wearable', 'greco_roman', 'centurion', 'armor', 'plume'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'imperial_crimson',
            options: ['imperial_crimson', 'praetorian_gold', 'legion_iron']
        },
        crestStyle: {
            type: 'select',
            group: 'structure',
            default: 'transverse',
            options: ['transverse', 'longitudinal']
        },
        hasCheekGuards: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        fitClearance: {
            type: 'number',
            group: 'proportion',
            default: 1.04,
            min: 0.96,
            max: 1.16,
            step: 0.04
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
            label: 'Centurion Transverse',
            values: {
                colorway: 'imperial_crimson',
                crestStyle: 'transverse',
                hasCheekGuards: true,
                fitClearance: 1.04,
                openAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Scout Iron Galea',
            values: {
                colorway: 'legion_iron',
                crestStyle: 'longitudinal',
                hasCheekGuards: false,
                fitClearance: 0.96,
                openAmount: 0.0,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Praetorian Grand',
            values: {
                colorway: 'praetorian_gold',
                crestStyle: 'transverse',
                hasCheekGuards: true,
                fitClearance: 1.12,
                openAmount: 0.25,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Night Watch Open',
            values: {
                colorway: 'imperial_crimson',
                crestStyle: 'transverse',
                hasCheekGuards: true,
                fitClearance: 1.08,
                openAmount: 0.75,
                nightMode: true,
                scale: 1.05
            }
        },
        alt_silhouette: {
            label: 'Tribune Longitudinal',
            values: {
                colorway: 'praetorian_gold',
                crestStyle: 'longitudinal',
                hasCheekGuards: true,
                fitClearance: 1.04,
                openAmount: 0.5,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: ['roman_gladius_sword', 'scutum_tower_shield', 'centurion_cape', 'roman_pilum_spear'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeCurvedPatch, makeFaceted,
        makeHelmetShell, evalVinylHeadPoint,
        makeBonePivot, mountPivotAtLocal, makeOffsetGroup, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_crimson', 'praetorian_gold', 'legion_iron'], 'imperial_crimson');
    const crestStyle = pick(options.crestStyle, ['transverse', 'longitudinal'], 'transverse');
    const hasCheekGuards = options.hasCheekGuards !== undefined ? Boolean(options.hasCheekGuards) : true;
    const fitClearance = clamp(options.fitClearance, 0.96, 1.16, 1.04);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway,
        crestStyle,
        hasCheekGuards,
        fitClearance,
        openAmount,
        nightMode,
        scale: S
    });

    const PALETTES = {
        imperial_crimson: {
            primary: '#B8C4D0',
            trim: '#D4A24C',
            hardware: '#3A414A',
            leather: '#5A3A22',
            plume: '#C93B4B',
            plumeTip: '#8E1F2D',
            gem: '#FF3B6B'
        },
        praetorian_gold: {
            primary: '#D4A24C',
            trim: '#F0CB78',
            hardware: '#4A3B2C',
            leather: '#4E2F1B',
            plume: '#FFF6E5',
            plumeTip: '#D8C4A0',
            gem: '#FF9E2C'
        },
        legion_iron: {
            primary: '#636D7A',
            trim: '#B89048',
            hardware: '#2E333B',
            leather: '#4A3120',
            plume: '#A62C38',
            plumeTip: '#6E1822',
            gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_crimson;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'paladin_knight'
    });
    const baseHeadH = 0.42 * S;
    const clr = evalWearableClearance('helmet', {
        headH: baseHeadH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const expandBase = 1.07 * fitClearance;
    const wallThick = 0.019 * S;
    const L = strictLayout({
        S,
        headH: baseHeadH,
        headCenterY: -baseHeadH * 0.48,
        innerRx: Math.max(0.205 * S, (clr.innerRx || 0.21 * S)),
        innerRz: Math.max(0.205 * S, (clr.innerRz || 0.21 * S)),
        expandBase,
        wallThick,
        shellOuterOff: (baseHeadH * 0.48) * (expandBase - 1.0) + wallThick,
        crestBaseY: baseHeadH * 0.02 + (baseHeadH * 0.48) * (expandBase * 1.04 - 1.0) + wallThick + 0.048 * S,
        crestSpan: (crestStyle === 'transverse' ? 0.24 : 0.26) * S,
        plumeH: 0.22 * S,
        cheekLen: 0.165 * S,
        cheekOpenRad: openAmount * (32 * Math.PI / 180),
        rRivet: 0.009 * S,
        rGem: 0.020 * S,
        rRing: 0.016 * S
    });

    const surfPt = (azDeg, elDeg, extraOff = 0) => {
        const p = evalVinylHeadPoint(L.headH, azDeg, elDeg, L.shellOuterOff + extraOff);
        return [p[0], p[1] + L.headCenterY, p[2]];
    };

    const matPrimary = makeMat('mat_helm_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_helm_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matHardware = makeMat('mat_helm_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.38,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matLeather = makeMat('mat_helm_leather', 'wood_natural', {
        color: pal.leather,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matPlume = makeMat('mat_helm_plume', 'cloth_accent', {
        color: pal.plume,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matPlumeTip = makeMat('mat_helm_plume_tip', 'cloth_accent', {
        color: pal.plumeTip,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_helm_gem', 'emissive_core', {
        color: pal.gem,
        roughness: 0.10,
        metalness: 0.14,
        emissive: pal.gem,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.gem,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.gem,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_helm_emblem_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;

        ctx.fillStyle = '#3B181E';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E8BE63';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.032;
        for (let i = -3; i <= 3; i++) {
            const ang = (i * 0.28) - Math.PI * 0.5;
            const lx = cx + Math.cos(ang) * r * 0.68;
            const ly = cy + Math.sin(ang) * r * 0.68;
            ctx.beginPath();
            ctx.ellipse(lx, ly, w * 0.06, w * 0.028, ang + 0.5, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.fillStyle = '#F5D57A';
        ctx.font = `bold ${Math.round(w * 0.24)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPQR', cx, cy + h * 0.03, w * 0.68);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.28
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
        if (matByName.mat_helm_primary) matByName.mat_helm_primary.color.set(p.primary);
        if (matByName.mat_helm_trim) matByName.mat_helm_trim.color.set(p.trim);
        if (matByName.mat_helm_hardware) matByName.mat_helm_hardware.color.set(p.hardware);
        if (matByName.mat_helm_leather) matByName.mat_helm_leather.color.set(p.leather);
        if (matByName.mat_helm_plume) matByName.mat_helm_plume.color.set(p.plume);
        if (matByName.mat_helm_plume_tip) matByName.mat_helm_plume_tip.color.set(p.plumeTip);
        if (matByName.mat_helm_gem) {
            matByName.mat_helm_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_helm_gem, p.gem, 0.22);
            setNightEmissive(matByName.mat_helm_gem, p.gem, 1.45);
        }
    });

    // 1. Primary Double-Walled Galea Dome Shell
    const helmCfg = {
        style: 'open_face',
        expand: L.expandBase,
        crownExpand: L.expandBase * 1.04,
        sideExpand: L.expandBase * 1.02,
        backExpand: L.expandBase * 1.03,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 54,
        faceTopElevDeg: 22,
        faceBotElevDeg: -38,
        browPeak: 0.026 * S,
        browOverhang: 0.034 * S,
        napeFlare: 0.052 * S,
        napeDropDeg: 26,
        cheekDropDeg: 8,
        crownRidge: 0.012 * S
    };
    const domeMesh = markNamedPart(makeMesh('helm_dome_shell', makeHelmetShell(L.headH, helmCfg), matPrimary));
    domeMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(domeMesh);

    // 2. Recessed Padded Leather Inner Rim Liner
    const linerPts = [];
    for (let i = 0; i <= 14; i++) {
        const az = -175 + (i / 14) * 350;
        const el = Math.abs(az) < 55 ? 20 : (Math.abs(az) < 115 ? -10 : -24);
        linerPts.push(surfPt(az, el, -L.wallThick * 0.72));
    }
    const linerMesh = makeMesh('helm_inner_liner', makeTaperedTube(linerPts, 0.012 * S, 18, 8, { profile: 'round' }), matLeather);
    animGroup.add(linerMesh);

    // 3. Sculpted Frontal Brow Reinforcement Diadem & Eyebrow Scrolls
    const browPts = [];
    for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        const az = -66 + t * 132;
        const el = 24 + Math.cos((t - 0.5) * Math.PI) * 7;
        browPts.push(surfPt(az, el, 0.008 * S));
    }
    const browBand = markNamedPart(makeMesh('helm_brow_band', makeTaperedTube(browPts, 0.015 * S, 16, 8, {
        profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0]
    }), matTrim));
    animGroup.add(browBand);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scrollPts = [
            surfPt(sgn * 10, 34, 0.009 * S),
            surfPt(sgn * 26, 39, 0.010 * S),
            surfPt(sgn * 44, 34, 0.009 * S),
            surfPt(sgn * 56, 26, 0.008 * S)
        ];
        const scrollMesh = makeMesh(`helm_brow_scroll_${side}`, makeTaperedTube(scrollPts, [0.009 * S, 0.012 * S, 0.009 * S, 0.005 * S], 10, 6), matTrim);
        animGroup.add(scrollMesh);

        // Chunky temple rivets along brow band
        for (const azR of [24, 48]) {
            const pRiv = surfPt(sgn * azR, 26, 0.014 * S);
            const rivet = makeMesh(`helm_brow_rivet_${side}_${azR}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matHardware);
            rivet.position.set(pRiv[0], pRiv[1], pRiv[2]);
            animGroup.add(rivet);
        }
    }

    // Asymmetric hero accent: gilded centurion laurel clasp on left temple (+X)
    const claspPts = [
        surfPt(62, 16, 0.010 * S),
        surfPt(68, 28, 0.013 * S),
        surfPt(64, 42, 0.011 * S)
    ];
    const rankSprig = makeMesh('helm_rank_sprig_l', makeTaperedTube(claspPts, [0.006 * S, 0.011 * S, 0.004 * S], 8, 6, {
        profile: 'ribbon', aspect: 1.6, normalHint: [0, 0, 1]
    }), matTrim);
    animGroup.add(rankSprig);

    // 4. Frontal Brow Bezel & Glowing Imperial Ruby/Amber Core Gem
    const pGem = surfPt(0, 32, 0.012 * S);
    const bezelGeo = makeLatheProfile([
        [0, -0.010 * S],
        [L.rGem * 1.42, -0.010 * S],
        [L.rGem * 1.50, 0.004 * S],
        [L.rGem * 1.18, 0.012 * S],
        [0, 0.012 * S]
    ], 12);
    bezelGeo.rotateX(Math.PI * 0.5);
    const browBezel = markNamedPart(makeMesh('helm_brow_bezel', bezelGeo, matTrim));
    browBezel.position.set(pGem[0], pGem[1], pGem[2]);
    browBezel.rotation.x = -0.32;
    animGroup.add(browBezel);

    const browGem = markNamedPart(makeMesh('helm_brow_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matGem, false));
    browGem.position.set(pGem[0], pGem[1] + 0.003 * S, pGem[2] + 0.010 * S);
    browGem.scale.set(0.95, 1.15, 0.65);
    animGroup.add(browGem);

    // 5. Rear Flared Nape Guard, Ribbed Trim, Heraldic Medallion & Carrying Ring (Back-3/4 Polish)
    const pNape = surfPt(180, -24, 0.018 * S);
    const napeGuard = markNamedPart(makeMesh('helm_nape_guard', makeCurvedPatch(0.24 * S, 0.095 * S, 0.014 * S, 0.14, 0.06, {
        segX: 10, segY: 5, oval: 0.35
    }), matPrimary));
    napeGuard.position.set(0, pNape[1] - 0.018 * S, pNape[2] - 0.022 * S);
    napeGuard.rotation.set(0.52, Math.PI, 0);
    animGroup.add(napeGuard);

    const napeTrimPts = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const az = 132 + t * 96;
        napeTrimPts.push(surfPt(az, -22, 0.016 * S));
    }
    const napeTrim = makeMesh('helm_nape_trim', makeTaperedTube(napeTrimPts, 0.011 * S, 12, 8, { profile: 'd_trim' }), matTrim);
    animGroup.add(napeTrim);

    // Circular rear heraldic plaque with SPQR laurel decal
    const pPlaque = surfPt(180, 6, 0.010 * S);
    const plaqueGeo = makeLatheProfile([
        [0, -0.012 * S],
        [0.044 * S, -0.012 * S],
        [0.046 * S, 0.004 * S],
        [0.042 * S, 0.008 * S],
        [0, 0.008 * S]
    ], 16);
    plaqueGeo.rotateX(-Math.PI * 0.5);
    const rearPlaque = markNamedPart(makeMesh('helm_rear_plaque', plaqueGeo, matTrim));
    rearPlaque.position.set(0, pPlaque[1], pPlaque[2]);
    animGroup.add(rearPlaque);

    mountSurfaceDecal('helm_spqr_decal', rearPlaque, matEmblemDecal, [0.072 * S, 0.072 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    // Roman iron carrying ring mounted beneath nape guard
    const ringBracket = makeMesh('helm_nape_ring_bracket', makeRoundedBox(0.026 * S, 0.022 * S, 0.028 * S, 0.006 * S, 2, 2.3), matHardware);
    ringBracket.position.set(0, pNape[1] - 0.042 * S, pNape[2] - 0.036 * S);
    animGroup.add(ringBracket);

    const ringPts = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        ringPts.push([Math.cos(a) * L.rRing, Math.sin(a) * L.rRing - 0.014 * S, 0]);
    }
    const napeRing = makeMesh('helm_nape_ring', makeTaperedTube(ringPts, 0.0055 * S, 12, 6, { closed: true }), matHardware);
    napeRing.position.set(0, pNape[1] - 0.052 * S, pNape[2] - 0.042 * S);
    animGroup.add(napeRing);

    // 6. Crown Crest Plinth, Bifurcated Crest Holder & Skinned Horsehair Plume
    const pCrown = surfPt(0, 90, -0.010 * S);
    const crestPlinthGeo = makeLatheProfile([
        [0, 0],
        [0.048 * S, 0],
        [0.044 * S, 0.016 * S],
        [0.024 * S, 0.032 * S],
        [0.032 * S, 0.048 * S],
        [0.020 * S, 0.060 * S],
        [0, 0.060 * S]
    ], 14);
    const crestPlinth = markNamedPart(makeMesh('helm_crest_plinth', crestPlinthGeo, matTrim));
    crestPlinth.position.set(0, pCrown[1], 0);
    animGroup.add(crestPlinth);

    const isTransverse = crestStyle === 'transverse';
    const holderPts = [];
    for (let i = 0; i <= 10; i++) {
        const u = (i / 10) * 2 - 1; // -1..+1
        const span = u * L.crestSpan;
        const archY = L.crestBaseY + 0.012 * S - u * u * 0.048 * S;
        holderPts.push(isTransverse ? [span, archY, 0] : [0, archY, span]);
    }
    const crestHolder = markNamedPart(makeMesh('helm_crest_holder', makeTaperedTube(holderPts, 0.018 * S, 16, 8, {
        profile: 'rect',
        aspect: 1.3,
        normalHint: [0, 1, 0]
    }), matTrim));
    animGroup.add(crestHolder);

    // Side stabilizing struts connecting crest holder down to helmet dome
    for (const endSgn of [-1, 1]) {
        const endPos = isTransverse
            ? [endSgn * L.crestSpan * 0.72, L.crestBaseY - 0.016 * S, 0]
            : [0, L.crestBaseY - 0.016 * S, endSgn * L.crestSpan * 0.72];
        const domeAnchor = isTransverse
            ? surfPt(endSgn * 90, 56, -0.008 * S)
            : surfPt(endSgn > 0 ? 0 : 180, 56, -0.008 * S);
        const strutMesh = makeMesh(`helm_crest_strut_${endSgn > 0 ? 'a' : 'b'}`, makeTaperedTube([domeAnchor, endPos], [0.010 * S, 0.008 * S], 6, 6), matTrim);
        animGroup.add(strutMesh);

        const capFinial = makeMesh(`helm_crest_cap_${endSgn > 0 ? 'a' : 'b'}`, new THREE.SphereGeometry(0.016 * S, 8, 6), matTrim);
        const capTip = isTransverse
            ? [endSgn * L.crestSpan, L.crestBaseY - 0.036 * S, 0]
            : [0, L.crestBaseY - 0.036 * S, endSgn * L.crestSpan];
        capFinial.position.set(capTip[0], capTip[1], capTip[2]);
        animGroup.add(capFinial);
    }

    // Articulated Skinned Horsehair Crest Plume (crest_plume_pivot -> plume_1..3_bone)
    const crestPlumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, L.crestBaseY + 0.006 * S, 0], {
        role: 'plume_sway',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-25, 25], z: [-25, 25] }
    }));

    const plumeSpinePts = [
        [0, -0.012 * S, 0],
        [0, L.plumeH * 0.36, -0.008 * S],
        [0, L.plumeH * 0.74, -0.032 * S],
        [0, L.plumeH * 1.02, -0.072 * S]
    ];
    const plumeRadii = [0.056 * S, 0.078 * S, 0.072 * S, 0.034 * S];
    const plumeRig = makeSkinnedTube('helm_plume_main', plumeSpinePts, plumeRadii, matPlume, {
        boneCount: 3,
        bonePrefix: 'plume',
        parent: crestPlumePivot,
        pinRoot: true,
        profile: 'ribbon',
        aspect: isTransverse ? 3.5 : 3.7,
        normalHint: isTransverse ? [1, 0, 0] : [0, 0, 1],
        tubularSeg: 14,
        radialSeg: 8
    });

    // Secondary sculpted upper crest mane ridge & trailing tail locks attached to plume bones
    const midBone = plumeRig.bones[1] || crestPlumePivot;
    const tipBone = plumeRig.tipBone || crestPlumePivot;
    const crestRidgePts = isTransverse
        ? [[-L.crestSpan * 0.96, 0.01 * S, -0.01 * S], [-L.crestSpan * 0.48, 0.075 * S, -0.02 * S], [0, 0.095 * S, -0.025 * S], [L.crestSpan * 0.48, 0.075 * S, -0.02 * S], [L.crestSpan * 0.96, 0.01 * S, -0.01 * S]]
        : [[0, 0.01 * S, L.crestSpan * 0.92], [0, 0.078 * S, L.crestSpan * 0.45], [0, 0.096 * S, 0], [0, 0.072 * S, -L.crestSpan * 0.48], [0, -0.02 * S, -L.crestSpan * 1.05]];
    const crestRidgeMesh = makeMesh('helm_plume_ridge', makeTaperedTube(crestRidgePts, [0.022 * S, 0.044 * S, 0.050 * S, 0.044 * S, 0.022 * S], 14, 8, {
        profile: 'ribbon',
        aspect: 1.55,
        normalHint: [0, 1, 0]
    }), matPlumeTip);
    midBone.add(crestRidgeMesh);

    for (const tSgn of [-1, 1]) {
        const tailPts = isTransverse
            ? [[tSgn * L.crestSpan * 0.72, 0, 0], [tSgn * L.crestSpan * 0.92, -0.055 * S, -0.03 * S], [tSgn * L.crestSpan * 0.96, -0.125 * S, -0.06 * S]]
            : [[tSgn * 0.018 * S, 0, -L.crestSpan * 0.65], [tSgn * 0.024 * S, -0.065 * S, -L.crestSpan * 0.92], [tSgn * 0.016 * S, -0.145 * S, -L.crestSpan * 1.06]];
        const tailMesh = makeMesh(`helm_plume_cascade_${tSgn > 0 ? 'l' : 'r'}`, makeTaperedTube(tailPts, [0.026 * S, 0.022 * S, 0.008 * S], 8, 6), matPlumeTip);
        tipBone.add(tailMesh);
    }

    // 7. Articulated Hinged Roman Cheek Guards (Bucculae)
    if (hasCheekGuards) {
        const cheekPts = [
            [-0.034 * S, 0.008 * S],
            [0.056 * S, 0.006 * S],
            [0.076 * S, -0.045 * S],
            [0.088 * S, -0.115 * S],
            [0.062 * S, -L.cheekLen],
            [0.010 * S, -L.cheekLen + 0.010 * S],
            [-0.028 * S, -0.108 * S],
            [-0.018 * S, -0.058 * S],
            [-0.036 * S, -0.024 * S]
        ];

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const pHinge = surfPt(sgn * 84, -8, 0.004 * S);
            const pivotName = `earflap_${side}_pivot`;
            const cheekPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, pHinge, {
                role: 'cheekguard_hinge',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-5, 35] } : { z: [-35, 5] },
                defaultOpenRatio: openAmount
            }));

            const cheekOffset = makeOffsetGroup(cheekPivot, `earflap_${side}_offset`, {
                rot: [0, 0, sgn * L.cheekOpenRad]
            });

            const hingeKnuckle = makeMesh(`cheek_hinge_${side}`, makeRoundedBox(0.026 * S, 0.024 * S, 0.058 * S, 0.006 * S, 2, 2.3), matTrim);
            hingeKnuckle.position.set(-sgn * 0.006 * S, 0.004 * S, 0.010 * S);
            cheekOffset.add(hingeKnuckle);

            const plateMesh = markNamedPart(makeMesh(`cheek_plate_${side}`, makeBeveledExtrude(cheekPts, 0.014 * S, 0.004 * S, {
                axis: 'x',
                cornerRadius: 0.010 * S,
                bevelSegments: 2
            }), matPrimary));
            plateMesh.position.set(sgn * 0.004 * S, -0.004 * S, 0);
            plateMesh.rotation.z = -sgn * 0.14;
            cheekOffset.add(plateMesh);

            const bossGeo = makeLatheProfile([
                [0, -0.006 * S],
                [0.024 * S, -0.006 * S],
                [0.022 * S, 0.006 * S],
                [0.012 * S, 0.012 * S],
                [0, 0.012 * S]
            ], 12);
            bossGeo.rotateZ(-sgn * Math.PI * 0.5);
            const cheekBoss = makeMesh(`cheek_boss_${side}`, bossGeo, matTrim);
            cheekBoss.position.set(sgn * 0.022 * S, -0.088 * S, 0.028 * S);
            cheekOffset.add(cheekBoss);

            const tieRingPts = [];
            for (let i = 0; i < 8; i++) {
                const a = (i / 8) * Math.PI * 2;
                tieRingPts.push([0, Math.sin(a) * 0.011 * S, Math.cos(a) * 0.011 * S]);
            }
            const tieRing = makeMesh(`cheek_tie_ring_${side}`, makeTaperedTube(tieRingPts, 0.004 * S, 10, 6, { closed: true }), matHardware);
            tieRing.position.set(-sgn * 0.012 * S, -L.cheekLen - 0.004 * S, 0.036 * S);
            cheekOffset.add(tieRing);

            addCollider({
                name: `col_cheek_${side}`,
                type: 'box',
                parentNode: cheekOffset,
                center: [0, -L.cheekLen * 0.5, 0.025 * S],
                halfExtents: [0.022 * S, L.cheekLen * 0.52, 0.062 * S],
                layer: 'equipment'
            });
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });
    addSocket('vfx_crest_fx', crestPlumePivot, [0, L.plumeH * 0.65, -0.02 * S], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addCollider({
        name: 'col_helm_dome',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.03 * S, -0.01 * S],
        radius: L.innerRx * 1.18,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_helm_crest',
        type: 'box',
        parentNode: crestPlumePivot,
        center: [0, L.plumeH * 0.5, -0.025 * S],
        halfExtents: isTransverse
            ? [L.crestSpan * 1.05, L.plumeH * 0.55, 0.065 * S]
            : [0.065 * S, L.plumeH * 0.55, L.crestSpan * 1.05],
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