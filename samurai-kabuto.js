// Asset: samurai_kabuto | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (helmet) | Rig: hinge_mechanism | Pivot: attach-point

export const meta = {
    id: 'samurai_kabuto',
    name: 'Samurai Kabuto',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.36,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'hinged_visor', 'plume_physics'],
    sceneTags: ['helmet', 'kabuto', 'samurai', 'feudal_japan', 'wearable', 'armor'],
    region: ['feudal_japan'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_shogun', options: ['crimson_shogun', 'obsidian_ronin', 'imperial_gold'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.15, step: 0.05 },
        crestSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        hasPlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Shogun',
            values: { colorway: 'crimson_shogun', fitClearance: 1.0, crestSpan: 1.0, openAmount: 0.0, hasPlume: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Ronin Compact',
            values: { colorway: 'obsidian_ronin', fitClearance: 0.95, crestSpan: 0.75, openAmount: 0.0, hasPlume: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Grand',
            values: { colorway: 'imperial_gold', fitClearance: 1.1, crestSpan: 1.3, openAmount: 0.0, hasPlume: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Visor Up',
            values: { colorway: 'crimson_shogun', fitClearance: 1.0, crestSpan: 1.1, openAmount: 0.75, hasPlume: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Obsidian Scout',
            values: { colorway: 'obsidian_ronin', fitClearance: 1.05, crestSpan: 1.2, openAmount: 0.25, hasPlume: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['samurai_katana', 'shogun_battle_fan', 'feudal_armor_cape', 'oni_war_mask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFaceted,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_shogun', 'obsidian_ronin', 'imperial_gold'], 'crimson_shogun');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.15, 1.0);
    const crestSpan = clamp(options.crestSpan, 0.75, 1.3, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasPlume = options.hasPlume !== undefined ? Boolean(options.hasPlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, crestSpan, openAmount, hasPlume, nightMode, scale: S });

    const PALETTES = {
        crimson_shogun: {
            lacquer: '#8F1D2C',
            iron: '#2E343D',
            brass: '#D8A648',
            silk: '#C93B4B',
            cord: '#FFF2D6',
            core: '#FF9E2C'
        },
        obsidian_ronin: {
            lacquer: '#232830',
            iron: '#454D59',
            brass: '#B8C4D0',
            silk: '#2F6FD6',
            cord: '#D4A24C',
            core: '#00E5FF'
        },
        imperial_gold: {
            lacquer: '#2B3A55',
            iron: '#3A414A',
            brass: '#E2B44F',
            silk: '#C93B4B',
            cord: '#FFF6E5',
            core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_shogun;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('helmet', {
        headH: 0.42 * S,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const headH = 0.42 * S;
    const headCenterY = -headH * 0.48;
    const shellExpand = 1.08 * fitClearance;
    const crownExpand = 1.10 * fitClearance;
    const sideExpand = 1.12 * fitClearance;
    const backExpand = 1.14 * fitClearance;
    const wallThick = 0.020 * S;

    const L = strictLayout({
        S,
        headH,
        headCenterY,
        shellExpand,
        crownExpand,
        sideExpand,
        backExpand,
        wallThick,
        innerRx: Math.max(0.18 * S, (clr.innerRx || 0.19 * S)),
        innerRz: Math.max(0.18 * S, (clr.innerRz || 0.19 * S)),
        crownTopY: headCenterY + headH * 0.50 * crownExpand + wallThick * 0.85,
        rCrown: 0.046 * S,
        rMedallion: 0.044 * S,
        rTrunnion: 0.022 * S,
        rRivet: 0.008 * S,
        visorPivotY: headCenterY + headH * 0.04,
        visorPivotZ: 0.024 * S,
        trunnionX: headH * 0.44 * sideExpand + wallThick * 0.8,
        shikoroBaseR: headH * 0.44 * backExpand + wallThick + 0.010 * S,
        shikoroTopY: headCenterY - headH * 0.05,
        shikoroStepR: 0.022 * S,
        shikoroStepY: 0.042 * S,
        crestSpanW: 0.24 * S * crestSpan,
        crestSpanH: 0.25 * S * crestSpan,
        hasPlume
    });

    const matLacquer = makeMat('mat_kabuto_lacquer', 'primary_surface', {
        color: pal.lacquer,
        roughness: 0.36,
        metalness: 0.08,
        clearcoat: 0.48,
        clearcoatRoughness: 0.18,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_kabuto_iron', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.56,
        metalness: 0.44,
        hdrMetalness: 0.78,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_kabuto_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matSilk = makeMat('mat_kabuto_silk', 'cloth_accent', {
        color: pal.silk,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matCord = makeMat('mat_kabuto_cord', 'cloth_accent', {
        color: pal.cord,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_kabuto_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.10,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matMonDecal = makeCanvasDecal('mat_kabuto_mon_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'east_asian_wadang', {
            bgColor: pal.lacquer,
            primaryColor: pal.brass,
            accentColor: pal.cord,
            transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

    const matOfudaDecal = makeCanvasDecal('mat_kabuto_ofuda_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7EBD2';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#8F1D2C';
        ctx.lineWidth = w * 0.06;
        ctx.strokeRect(w * 0.08, h * 0.06, w * 0.84, h * 0.88);
        ctx.fillStyle = '#1E1A18';
        ctx.font = `bold ${Math.round(w * 0.32)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('武', w * 0.5, h * 0.34, w * 0.72);
        ctx.fillText('運', w * 0.5, h * 0.68, w * 0.72);
    }, { width: 128, height: 256, roughness: 0.78, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_shogun;
        if (matByName.mat_kabuto_lacquer) matByName.mat_kabuto_lacquer.color.set(p.lacquer);
        if (matByName.mat_kabuto_iron) matByName.mat_kabuto_iron.color.set(p.iron);
        if (matByName.mat_kabuto_brass) matByName.mat_kabuto_brass.color.set(p.brass);
        if (matByName.mat_kabuto_silk) matByName.mat_kabuto_silk.color.set(p.silk);
        if (matByName.mat_kabuto_cord) matByName.mat_kabuto_cord.color.set(p.cord);
        if (matByName.mat_kabuto_core) {
            matByName.mat_kabuto_core.color.set(p.core);
            setDayEmissive(matByName.mat_kabuto_core, p.core, 0.22);
            setNightEmissive(matByName.mat_kabuto_core, p.core, 1.45);
        }
    });

    // 1. Primary Kabuto Bowl (Hachi) via watertight double-walled makeHelmetShell
    const helmCfg = {
        style: 'combat_helm',
        expand: L.shellExpand,
        crownExpand: L.crownExpand,
        sideExpand: L.sideExpand,
        backExpand: L.backExpand,
        wallThick: L.wallThick,
        faceOpenHalfWDeg: 60,
        faceTopElevDeg: 18,
        faceBotElevDeg: -34,
        chinGuard: false,
        crownRidge: 0.014 * S,
        cheekDropDeg: 22,
        napeDropDeg: 36,
        browPeak: 0.015 * S,
        browOverhang: 0.020 * S,
        napeFlare: 0.024 * S
    };
    const hachiMesh = markNamedPart(makeMesh('kabuto_hachi_shell', makeHelmetShell(L.headH, helmCfg), matLacquer));
    hachiMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(hachiMesh);

    // 2. Crown Tehen-kanamono Finial Ring + Core Jewel
    const tehenGeo = makeLatheProfile([
        [0, 0],
        [L.rCrown * 1.18, 0],
        [L.rCrown * 1.24, 0.012 * S],
        [L.rCrown * 0.96, 0.024 * S],
        [L.rCrown * 0.72, 0.032 * S],
        [0, 0.030 * S]
    ], 16, null, 28);
    const tehenRing = markNamedPart(makeMesh('tehen_crown_ring', tehenGeo, matBrass));
    tehenRing.position.set(0, L.crownTopY - 0.014 * S, -0.008 * S);
    animGroup.add(tehenRing);

    const tehenGem = makeMesh('tehen_spirit_gem', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matCore, false);
    tehenGem.position.set(0, L.crownTopY + 0.018 * S, -0.008 * S);
    animGroup.add(tehenGem);

    // 3. Radial Suji-bachi Fluted Bowl Ribs hugging dome surface
    const ribAzimuths = [0, 55, 115, 180, -115, -55];
    for (let i = 0; i < ribAzimuths.length; i++) {
        const az = ribAzimuths[i];
        const pts = [];
        const elevStart = 84;
        const elevEnd = az === 0 ? 22 : (Math.abs(az) > 100 ? -8 : 10);
        for (let k = 0; k <= 5; k++) {
            const el = elevStart + (elevEnd - elevStart) * (k / 5);
            const p = evalVinylHeadPoint(L.headH, az, el, L.wallThick * 0.95 + 0.014 * S * (L.shellExpand - 1.0) * 6.0);
            pts.push([p[0] * L.sideExpand * 0.98, L.headCenterY + p[1] * L.crownExpand * 0.98, p[2] * L.backExpand * 0.98]);
        }
        const ribMat = (az === 0 || az === 180) ? matBrass : matIron;
        animGroup.add(makeMesh(`suji_rib_${i}`, makeTaperedTube(pts, [0.006 * S, 0.008 * S], 10, 6), ribMat));
    }

    // 4. Forehead Haraidate Bracket + Kuwagata Crescent Horns + Maedate Clan Crest
    const browAnchor = evalVinylHeadPoint(L.headH, 0, 26, L.wallThick + 0.022 * S);
    const crestGroup = makeGroup('kabuto_crest_group');
    crestGroup.position.set(0, L.headCenterY + browAnchor[1] * L.crownExpand, browAnchor[2] * L.shellExpand + 0.012 * S);
    animGroup.add(crestGroup);

    const haraidate = markNamedPart(makeMesh('haraidate_bracket', makeRoundedBox(0.064 * S, 0.068 * S, 0.036 * S, 0.010 * S, 2, 2.4), matBrass));
    haraidate.position.set(0, 0, -0.008 * S);
    crestGroup.add(haraidate);

    const hornPtsRight = [
        [0.018 * S, -0.010 * S],
        [0.095 * S * crestSpan, 0.018 * S],
        [0.190 * S * crestSpan, 0.095 * S * crestSpan],
        [L.crestSpanW, L.crestSpanH],
        [L.crestSpanW * 0.86, L.crestSpanH * 0.98],
        [0.145 * S * crestSpan, 0.130 * S * crestSpan],
        [0.072 * S * crestSpan, 0.056 * S],
        [0.016 * S, 0.022 * S]
    ];
    const hornPtsLeft = hornPtsRight.map(([x, y]) => [-x, y]).reverse();

    const hornL = markNamedPart(makeMesh('kuwagata_horn_l', makeBeveledExtrude(hornPtsRight, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), matBrass));
    hornL.position.set(0.004 * S, 0.006 * S, 0.004 * S);
    hornL.rotation.set(-0.18, -0.14, 0);
    const hornR = markNamedPart(makeMesh('kuwagata_horn_r', makeBeveledExtrude(hornPtsLeft, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), matBrass));
    hornR.position.set(-0.004 * S, 0.006 * S, 0.004 * S);
    hornR.rotation.set(-0.18, 0.14, 0);
    crestGroup.add(hornL, hornR);

    const medPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        medPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
    }
    const maedateDisc = markNamedPart(makeMesh('maedate_mon_disc', makeBeveledExtrude(medPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), matBrass));
    maedateDisc.position.set(0, 0.010 * S, 0.014 * S);
    crestGroup.add(maedateDisc);

    mountSurfaceDecal('maedate_mon_decal', maedateDisc, matMonDecal, [L.rMedallion * 1.68, L.rMedallion * 1.68], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: crestGroup
    });

    const maedateGem = makeMesh('maedate_core_gem', makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matCore, false);
    maedateGem.position.set(0, -0.026 * S, 0.018 * S);
    crestGroup.add(maedateGem);

    // 5. Shikoro (3-Tier Flared Lacquered Neck Guard) + Braided Silk Odoshi Lacing
    const shikoroArcSegs = 14;
    const shikoroHalfDeg = 114;
    for (let tier = 0; tier < 3; tier++) {
        const rTier = L.shikoroBaseR + tier * L.shikoroStepR;
        const yTier = L.shikoroTopY - tier * L.shikoroStepY;
        const arcPts = [];
        for (let k = 0; k <= shikoroArcSegs; k++) {
            const frac = k / shikoroArcSegs;
            const ang = ((-shikoroHalfDeg) + (shikoroHalfDeg * 2) * frac) * (Math.PI / 180);
            arcPts.push([Math.sin(ang) * rTier, yTier, -Math.cos(ang) * rTier]);
        }
        const stations = [
            { t: 0, profile: 'rect', scaleX: 0.044 * S, scaleY: 0.014 * S },
            { t: 0.5, profile: 'rect', scaleX: 0.050 * S, scaleY: 0.015 * S },
            { t: 1, profile: 'rect', scaleX: 0.044 * S, scaleY: 0.014 * S }
        ];
        const tierMesh = markNamedPart(makeMesh(`shikoro_tier_${tier + 1}`, makeLoftSurface(arcPts, stations, {
            tubularSeg: 18, radialSeg: 8, normalHint: [0, 1, 0]
        }), tier === 1 ? matIron : matLacquer));
        animGroup.add(tierMesh);
    }

    // Silk Odoshi vertical lacing straps + brass rivets across the rear shikoro
    const odoshiAnglesDeg = [-80, -48, -16, 16, 48, 80];
    for (let i = 0; i < odoshiAnglesDeg.length; i++) {
        const ang = odoshiAnglesDeg[i] * (Math.PI / 180);
        const rTop = L.shikoroBaseR + 0.008 * S;
        const rBot = L.shikoroBaseR + 2 * L.shikoroStepR + 0.010 * S;
        const yTop = L.shikoroTopY + 0.012 * S;
        const yBot = L.shikoroTopY - 2 * L.shikoroStepY - 0.014 * S;
        const cordPts = [
            [Math.sin(ang) * rTop, yTop, -Math.cos(ang) * rTop],
            [Math.sin(ang) * ((rTop + rBot) * 0.5 + 0.004 * S), (yTop + yBot) * 0.5, -Math.cos(ang) * ((rTop + rBot) * 0.5 + 0.004 * S)],
            [Math.sin(ang) * rBot, yBot, -Math.cos(ang) * rBot]
        ];
        animGroup.add(makeMesh(`odoshi_cord_${i}`, makeTaperedTube(cordPts, [0.008 * S, 0.009 * S], 8, 6, { profile: 'strap' }), matSilk));

        const rivet = makeMesh(`shikoro_rivet_${i}`, makeRoundedBox(L.rRivet * 1.6, L.rRivet * 1.6, L.rRivet * 1.6, L.rRivet * 0.5, 2, 2.4), matBrass);
        rivet.position.set(Math.sin(ang) * (rBot + 0.002 * S), yBot + 0.012 * S, -Math.cos(ang) * (rBot + 0.002 * S));
        animGroup.add(rivet);
    }

    // 6. Fukigaeshi (Turned-Back Winged Ear Guards) + Asymmetric Ofuda Talisman
    const fukiPts = [
        [0, -0.055 * S],
        [0.056 * S, -0.044 * S],
        [0.068 * S, 0.024 * S],
        [0.036 * S, 0.056 * S],
        [0, 0.048 * S]
    ];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pts = side === 'l' ? fukiPts : fukiPts.map(([x, y]) => [-x, y]).reverse();
        const fukiGroup = makeGroup(`fukigaeshi_group_${side}`);
        fukiGroup.position.set(sgn * (L.shikoroBaseR * 0.90), L.shikoroTopY - 0.012 * S, 0.095 * S);
        fukiGroup.rotation.set(0.08, sgn * 0.62, sgn * -0.10);
        animGroup.add(fukiGroup);

        const plate = markNamedPart(makeMesh(`fukigaeshi_${side}`, makeBeveledExtrude(pts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), matLacquer));
        const trimBar = makeMesh(`fukigaeshi_trim_${side}`, makeRoundedBox(0.014 * S, 0.086 * S, 0.018 * S, 0.004 * S, 2, 2.4), matBrass);
        trimBar.position.set(sgn * 0.058 * S, -0.006 * S, 0.002 * S);
        const stud = makeMesh(`fukigaeshi_stud_${side}`, makeRoundedBox(0.022 * S, 0.022 * S, 0.016 * S, 0.006 * S, 2, 2.5), matBrass);
        stud.position.set(sgn * 0.032 * S, 0.006 * S, 0.008 * S);
        fukiGroup.add(plate, trimBar, stud);

        // Chin-cord anchor ring + knotted silk cord stub
        const ring = makeMesh(`chin_ring_${side}`, makeRoundedBox(0.018 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.4), matBrass);
        ring.position.set(sgn * (L.shikoroBaseR * 0.80), L.shikoroTopY - 0.068 * S, 0.068 * S);
        const cordTail = makeMesh(`chin_cord_${side}`, makeTaperedTube([
            [sgn * (L.shikoroBaseR * 0.80), L.shikoroTopY - 0.074 * S, 0.068 * S],
            [sgn * (L.shikoroBaseR * 0.72), L.shikoroTopY - 0.130 * S, 0.082 * S],
            [sgn * (L.shikoroBaseR * 0.58), L.shikoroTopY - 0.165 * S, 0.095 * S]
        ], [0.009 * S, 0.006 * S], 8, 6), matCord);
        animGroup.add(ring, cordTail);
    }

    // Asymmetric Narrative Detail: Rear Agemaki Silk Knot + Right-Side Ofuda War Talisman
    const agemakiGroup = makeGroup('agemaki_knot_group');
    agemakiGroup.position.set(0, L.shikoroTopY + 0.028 * S, -(L.shikoroBaseR + 0.012 * S));
    animGroup.add(agemakiGroup);
    agemakiGroup.add(makeMesh('agemaki_center_knot', makeRoundedBox(0.034 * S, 0.028 * S, 0.024 * S, 0.009 * S, 2, 2.5), matSilk));
    for (const sgn of [-1, 1]) {
        const loop = makeMesh(`agemaki_loop_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.044 * S, 0.014 * S, -0.010 * S],
            [sgn * 0.048 * S, -0.016 * S, -0.008 * S],
            [0, -0.006 * S, 0]
        ], [0.009 * S, 0.009 * S], 10, 6), matSilk);
        agemakiGroup.add(loop);
    }

    const ofudaTag = makeMesh('ofuda_talisman_r', makeRoundedBox(0.028 * S, 0.064 * S, 0.006 * S, 0.002 * S, 2, 2.2), matCord);
    ofudaTag.position.set(-(L.shikoroBaseR * 0.94), L.shikoroTopY - 0.064 * S, 0.042 * S);
    ofudaTag.rotation.set(0.12, -0.42, -0.14);
    animGroup.add(ofudaTag);
    mountSurfaceDecal('ofuda_decal_r', ofudaTag, matOfudaDecal, [0.024 * S, 0.058 * S], {
        face: '+z', surfaceOffset: 0.004, conformToSurface: 'auto', parent: animGroup
    });

    // 7. Articulated Visor Pivot (Hinged Mabizashi Brow Visor + Temple Trunnions)
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'helmet_visor',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', {
        rot: [-openAmount * (72 * Math.PI / 180), 0, 0]
    });

    const visorGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'tactical_armored',
        visorBotElevDeg: -8,
        domeBulge: 0.014 * S,
        keelRidge: 0.010 * S,
        pivotOrigin: [0, L.visorPivotY - L.headCenterY, L.visorPivotZ]
    });
    const visorMesh = markNamedPart(makeMesh('kabuto_visor_shield', visorGeo, matIron));
    visorOffset.add(visorMesh);

    // Mabizashi sculpted brow trim + night-glow optic slit
    const browTrimArc = [];
    for (let k = 0; k <= 10; k++) {
        const ang = ((-56) + 112 * (k / 10)) * (Math.PI / 180);
        const rBrow = L.headH * 0.45 * L.shellExpand + L.wallThick + 0.016 * S;
        browTrimArc.push([Math.sin(ang) * rBrow, 0.036 * S - Math.abs(ang) * 0.016 * S, Math.cos(ang) * rBrow - L.visorPivotZ]);
    }
    visorOffset.add(makeMesh('mabizashi_brass_rim', makeTaperedTube(browTrimArc, [0.008 * S, 0.010 * S], 12, 6), matBrass));

    const opticArc = [];
    for (let k = 0; k <= 8; k++) {
        const ang = ((-34) + 68 * (k / 8)) * (Math.PI / 180);
        const rOpt = L.headH * 0.45 * L.shellExpand + L.wallThick + 0.020 * S;
        opticArc.push([Math.sin(ang) * rOpt, -0.004 * S, Math.cos(ang) * rOpt - L.visorPivotZ]);
    }
    visorOffset.add(makeMesh('visor_optic_slit', makeTaperedTube(opticArc, [0.0045 * S, 0.0045 * S], 10, 6), matCore, false));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const trunnion = makeMesh(`visor_trunnion_${side}`, makeLatheProfile([
            [0, -0.018 * S],
            [L.rTrunnion, -0.018 * S],
            [L.rTrunnion * 1.05, 0.008 * S],
            [L.rTrunnion * 0.72, 0.018 * S],
            [0, 0.018 * S]
        ], 12, null, 28), matBrass);
        trunnion.position.set(sgn * (L.trunnionX - 0.006 * S), 0, 0);
        trunnion.rotation.z = sgn * (-Math.PI * 0.5);
        visorOffset.add(trunnion);
    }

    // 8. Optional Flowing Horsehair/Silk War Plume (crest_plume_pivot -> plume_1..3_bone)
    if (hasPlume) {
        const plumeOriginY = L.crownTopY - 0.012 * S;
        const plumeOriginZ = -(L.headH * 0.22 * L.backExpand);
        const crestPlumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [0, plumeOriginY, plumeOriginZ], {
            role: 'plume_sway',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-22, 36], z: [-24, 24] }
        }));
        const ferrule = makeMesh('plume_brass_ferrule', makeLatheProfile([
            [0, -0.018 * S],
            [0.022 * S, -0.018 * S],
            [0.026 * S, 0.014 * S],
            [0.018 * S, 0.028 * S],
            [0, 0.028 * S]
        ], 12, null, 28), matBrass);
        ferrule.rotation.x = -0.35;
        crestPlumePivot.add(ferrule);

        makeSkinnedTube('kabuto_war_plume', [
            [0, 0.010 * S, -0.004 * S],
            [0, 0.068 * S, -0.075 * S],
            [0, 0.032 * S, -0.175 * S],
            [0, -0.088 * S, -0.245 * S],
            [0, -0.215 * S, -0.275 * S]
        ], [0.018 * S, 0.034 * S, 0.038 * S, 0.026 * S, 0.008 * S], matSilk, {
            boneCount: 3,
            bonePrefix: 'plume',
            parent: crestPlumePivot,
            pinRoot: true,
            tubularSeg: 16,
            radialSeg: 8,
            aspect: 1.35,
            normalHint: [0, 1, 0]
        });
    }

    // 9. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_kabuto_dome',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + 0.03 * S, 0],
        radius: L.headH * 0.56 * L.shellExpand,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_kabuto_shikoro',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.shikoroTopY - L.shikoroStepY, -L.shikoroBaseR * 0.45],
        halfExtents: [L.shikoroBaseR + 0.04 * S, 0.085 * S, L.shikoroBaseR * 0.72],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_kabuto_visor',
        type: 'box',
        parentNode: visorPivot,
        center: [0, 0.01 * S, L.headH * 0.36 * L.shellExpand],
        halfExtents: [L.trunnionX * 0.85, 0.065 * S, 0.095 * S],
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