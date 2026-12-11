// Asset: horned_viking_helmet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'horned_viking_helmet',
    name: 'Horned Viking Helmet',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.38,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'flip_visor', 'articulated_cheekguards'],
    sceneTags: ['helmet', 'viking', 'nordic', 'horned', 'wearable', 'dwarf_veteran'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_jarl', options: ['iron_jarl', 'frost_valkyrie', 'bronze_berserker'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.95, max: 1.15, step: 0.05 },
        hornScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasCheekGuards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Iron Jarl Helm',
            values: { colorway: 'iron_jarl', fitClearance: 1.0, hornScale: 1.0, openAmount: 0.0, hasCheekGuards: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Raider Cap',
            values: { colorway: 'iron_jarl', fitClearance: 0.95, hornScale: 0.75, openAmount: 0.0, hasCheekGuards: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Warlord Greathelm',
            values: { colorway: 'bronze_berserker', fitClearance: 1.1, hornScale: 1.35, openAmount: 0.0, hasCheekGuards: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Frost Rune Visor Up',
            values: { colorway: 'frost_valkyrie', fitClearance: 1.05, hornScale: 1.15, openAmount: 0.8, hasCheekGuards: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Berserker Open Brow',
            values: { colorway: 'bronze_berserker', fitClearance: 1.0, hornScale: 1.25, openAmount: 0.6, hasCheekGuards: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['viking_battle_axe', 'nordic_round_shield', 'nordic_fur_cape', 'viking_longhouse_hall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, rand, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted,
        makeHelmetShell, makeHelmetVisor, evalVinylHeadPoint,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_jarl', 'frost_valkyrie', 'bronze_berserker'], 'iron_jarl');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.15, 1.0);
    const hornScale = clamp(options.hornScale, 0.75, 1.35, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasCheekGuards = options.hasCheekGuards !== undefined ? Boolean(options.hasCheekGuards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, hornScale, openAmount, hasCheekGuards, nightMode, scale: S });

    const PALETTES = {
        iron_jarl: {
            iron: '#4B535E',
            brass: '#D4A24C',
            horn: '#E8DEC8',
            leather: '#5A3A22',
            fur: '#6E5A49',
            rune: '#FF9E2C'
        },
        frost_valkyrie: {
            iron: '#8FA0B2',
            brass: '#C9D6E2',
            horn: '#EEF4FA',
            leather: '#3E4652',
            fur: '#4B5868',
            rune: '#00E5FF'
        },
        bronze_berserker: {
            iron: '#5C4332',
            brass: '#D99B3E',
            horn: '#DFCCA8',
            leather: '#4A2B18',
            fur: '#3D3028',
            rune: '#FF5A36'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_jarl;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('helmet', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const headH = 0.42 * S;
    const baseExpand = Math.max(1.13, ((clr.innerRx || 0.21) / (0.42 * 0.44)) * 0.98) * fitClearance;
    const L = strictLayout({
        S,
        headH,
        headCenterY: -headH * 0.48,
        expand: baseExpand,
        crownExpand: baseExpand * 1.03,
        sideExpand: baseExpand * 1.01,
        backExpand: baseExpand * 1.02,
        wallThick: 0.017 * S,
        hornLen: 0.24 * S * hornScale,
        rHornBase: 0.042 * S * Math.pow(hornScale, 0.45),
        rRivet: 0.0085 * S,
        visorPivotY: -headH * 0.48 + headH * 0.06,
        visorPivotZ: headH * 0.04,
        hasCheekGuards: hasCheekGuards ? 1 : 0
    });

    const matIron = makeMat('mat_helm_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_helm_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matHorn = makeMat('mat_helm_horn', 'organic_skin', {
        color: pal.horn, roughness: 0.52, metalness: 0.04,
        microKind: 'horn_bone', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_helm_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.78, metalness: 0.03,
        microKind: 'leather'
    });
    const matFur = makeMat('mat_helm_fur', 'cloth_accent', {
        color: pal.fur, roughness: 0.88, metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matRune = makeMat('mat_helm_rune', 'emissive_core', {
        color: pal.rune, roughness: 0.12, metalness: 0.14,
        emissive: pal.rune, emissiveIntensity: nightMode ? 1.5 : 0.22,
        dayEmissive: pal.rune, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.rune, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });

    const decalNorseMat = makeCanvasDecal('mat_decal_norse', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#2B241E';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.rune;
        ctx.lineWidth = w * 0.042;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const x1 = cx + Math.cos(a) * rOuter * 0.16;
            const y1 = cy + Math.sin(a) * rOuter * 0.16;
            const x2 = cx + Math.cos(a) * rOuter * 0.68;
            const y2 = cy + Math.sin(a) * rOuter * 0.68;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
            const px = -Math.sin(a) * rOuter * 0.11;
            const py = Math.cos(a) * rOuter * 0.11;
            ctx.beginPath();
            ctx.moveTo(x2 - Math.cos(a) * rOuter * 0.14 + px, y2 - Math.sin(a) * rOuter * 0.14 + py);
            ctx.lineTo(x2 - Math.cos(a) * rOuter * 0.14 - px, y2 - Math.sin(a) * rOuter * 0.14 - py);
            ctx.stroke();
        }
        ctx.fillStyle = pal.rune;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.28,
        dayEmissive: pal.rune,
        dayEmissiveIntensity: 0.12,
        nightEmissive: pal.rune,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_jarl;
        if (matByName.mat_helm_iron) matByName.mat_helm_iron.color.set(p.iron);
        if (matByName.mat_helm_brass) matByName.mat_helm_brass.color.set(p.brass);
        if (matByName.mat_helm_horn) matByName.mat_helm_horn.color.set(p.horn);
        if (matByName.mat_helm_leather) matByName.mat_helm_leather.color.set(p.leather);
        if (matByName.mat_helm_fur) matByName.mat_helm_fur.color.set(p.fur);
        if (matByName.mat_helm_rune) {
            matByName.mat_helm_rune.color.set(p.rune);
            setDayEmissive(matByName.mat_helm_rune, p.rune, 0.22);
            setNightEmissive(matByName.mat_helm_rune, p.rune, 1.5);
        }
        if (matByName.mat_decal_norse) {
            setDayEmissive(matByName.mat_decal_norse, p.rune, 0.12);
            setNightEmissive(matByName.mat_decal_norse, p.rune, 0.95);
        }
    });

    const evalDomePt = (azDeg, elDeg, extraOffset = 0) => {
        const base = evalVinylHeadPoint(L.headH, azDeg, elDeg, 0);
        const radScale = L.expand + 0.04;
        const p = new THREE.Vector3(base[0] * L.sideExpand, base[1] * L.crownExpand, base[2] * radScale);
        const dir = p.clone().normalize();
        p.addScaledVector(dir, extraOffset);
        return [p.x, p.y + L.headCenterY, p.z];
    };

    const helmCfg = {
        style: 'dome_helm',
        expand: L.expand,
        crownExpand: L.crownExpand,
        sideExpand: L.sideExpand,
        backExpand: L.backExpand,
        wallThick: L.wallThick,
        frontCutRatio: 0.12,
        sideCutRatio: -0.02,
        backCutRatio: -0.14,
        crownRidge: 0.016 * S,
        browOverhang: 0.014 * S,
        napeFlare: 0.014 * S,
        rimBevel: 0.005 * S,
        segA: 32,
        segR: 18
    };

    const domeShell = markNamedPart(makeMesh('helm_dome_shell', makeHelmetShell(L.headH, helmCfg), matIron));
    domeShell.position.set(0, L.headCenterY, 0);
    animGroup.add(domeShell);

    const browBandPts = [];
    for (let i = 0; i <= 24; i++) {
        const az = (i / 24) * 360 - 180;
        const el = 10 - 10 * Math.pow(Math.abs(az) / 180, 1.35);
        browBandPts.push(evalDomePt(az, el, 0.006 * S));
    }
    const browBand = markNamedPart(makeMesh('helm_brow_band', makeTaperedTube(browBandPts, 0.018 * S, 28, 8, {
        profile: 'd_trim', aspect: 1.55, closed: true
    }), matBrass));
    animGroup.add(browBand);

    const linerRollPts = [];
    for (let i = 0; i <= 20; i++) {
        const az = (i / 20) * 360 - 180;
        const el = 7 - 10 * Math.pow(Math.abs(az) / 180, 1.35);
        linerRollPts.push(evalDomePt(az, el, -0.008 * S));
    }
    const linerRoll = makeMesh('helm_leather_liner_roll', makeTaperedTube(linerRollPts, 0.011 * S, 24, 7, {
        profile: 'round', closed: true
    }), matLeather);
    animGroup.add(linerRoll);

    const crestPts = [];
    for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const angle = -76 + t * 176;
        const az = angle <= 0 ? 0 : 180;
        const el = 90 - Math.abs(angle);
        crestPts.push(evalDomePt(az, el, 0.012 * S));
    }
    const sagittalCrest = markNamedPart(makeMesh('helm_sagittal_crest', makeTaperedTube(crestPts, 0.017 * S, 20, 8, {
        profile: 'd_trim', aspect: 1.45, capEnds: true
    }), matBrass));
    animGroup.add(sagittalCrest);

    const crossBandPts = [];
    for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const angle = -84 + t * 168;
        const az = angle >= 0 ? 90 : -90;
        const el = 90 - Math.abs(angle);
        crossBandPts.push(evalDomePt(az, el, 0.009 * S));
    }
    const crossBand = makeMesh('helm_transverse_band', makeTaperedTube(crossBandPts, 0.014 * S, 18, 8, {
        profile: 'd_trim', aspect: 1.35, capEnds: true
    }), matBrass);
    animGroup.add(crossBand);

    const crownTop = evalDomePt(0, 90, -0.006 * S);
    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.044 * S, 0.002 * S],
        [0.042 * S, 0.014 * S],
        [0.026 * S, 0.024 * S],
        [0.022 * S, 0.040 * S],
        [0.010 * S, 0.056 * S],
        [0.004 * S, 0.072 * S],
        [0, 0.078 * S]
    ], 14);
    const crownFinial = markNamedPart(makeMesh('helm_crown_finial', finialGeo, matBrass));
    crownFinial.position.set(crownTop[0], crownTop[1], crownTop[2]);
    animGroup.add(crownFinial);

    const browBossPos = evalDomePt(0, 22, 0.014 * S);
    const browBoss = markNamedPart(makeMesh('helm_brow_boss', makeRoundedBox(0.068 * S, 0.062 * S, 0.026 * S, 0.012 * S, 2, 2.4), matBrass));
    browBoss.position.set(browBossPos[0], browBossPos[1], browBossPos[2]);
    browBoss.rotation.x = -0.22;
    animGroup.add(browBoss);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [browBossPos[0], browBossPos[1] + 0.002 * S, browBossPos[2] + 0.012 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const runeStone = makeMesh('brow_rune_stone', makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)), matRune, false);
    runeStone.scale.set(0.85, 1.15, 0.55);
    corePivot.add(runeStone);

    const hornSocketGeo = makeLatheProfile([
        [0, -0.016 * S],
        [L.rHornBase * 1.48, -0.014 * S],
        [L.rHornBase * 1.44, 0.012 * S],
        [L.rHornBase * 1.24, 0.024 * S],
        [L.rHornBase * 1.18, 0.044 * S],
        [L.rHornBase * 1.02, 0.048 * S],
        [0, 0.046 * S]
    ], 14);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const isNotched = sgn < 0;
        const rootPt = evalDomePt(sgn * 78, 34, -0.014 * S);
        const hornGroup = makeGroup(`horn_assembly_${tag}`);
        hornGroup.position.set(rootPt[0], rootPt[1], rootPt[2]);
        animGroup.add(hornGroup);

        const collar = markNamedPart(makeMesh(`horn_collar_${tag}`, hornSocketGeo, matBrass));
        collar.rotation.z = sgn > 0 ? -Math.PI * 0.44 : Math.PI * 0.44;
        collar.rotation.y = sgn * 0.14;
        hornGroup.add(collar);

        const lenMul = isNotched ? 0.88 : 1.0;
        const hLen = L.hornLen * lenMul;
        const hornPts = [
            [0, 0, 0],
            [sgn * hLen * 0.34, hLen * 0.08, hLen * 0.10],
            [sgn * hLen * 0.68, hLen * 0.30, hLen * 0.24],
            [sgn * hLen * 0.86, hLen * 0.68, hLen * 0.22],
            [sgn * hLen * 0.74, hLen * 1.06, hLen * 0.06]
        ];
        const hornRadii = [
            L.rHornBase * 0.96,
            L.rHornBase * 0.82,
            L.rHornBase * 0.60,
            L.rHornBase * 0.34,
            isNotched ? L.rHornBase * 0.18 : L.rHornBase * 0.07
        ];
        const hornMesh = markNamedPart(makeMesh(`viking_horn_${tag}`, makeTaperedTube(hornPts, hornRadii, 18, 12, {
            profile: 'round', capEnds: true
        }), matHorn));
        hornGroup.add(hornMesh);

        if (isNotched) {
            const repairBand = makeMesh('horn_repair_band_r', makeTaperedTube([
                [sgn * hLen * 0.48, hLen * 0.17, hLen * 0.17],
                [sgn * hLen * 0.62, hLen * 0.26, hLen * 0.22]
            ], [L.rHornBase * 0.76, L.rHornBase * 0.68], 8, 10, { capEnds: true }), matBrass);
            hornGroup.add(repairBand);
        } else {
            const charmCord = makeMesh('horn_charm_cord_l', makeTaperedTube([
                [sgn * hLen * 0.22, hLen * 0.02, hLen * 0.08],
                [sgn * hLen * 0.25, -0.055 * S, hLen * 0.09],
                [sgn * hLen * 0.23, -0.105 * S, hLen * 0.10]
            ], [0.006 * S, 0.005 * S, 0.004 * S], 8, 6, { capEnds: true }), matLeather);
            const charmBead = makeMesh('horn_charm_bead_l', makeRoundedBox(0.020 * S, 0.026 * S, 0.014 * S, 0.005 * S, 2, 2.3), matBrass);
            charmBead.position.set(sgn * hLen * 0.23, -0.112 * S, hLen * 0.10);
            charmBead.rotation.z = (rand() - 0.5) * 0.12;
            hornGroup.add(charmCord, charmBead);
        }

        const rivetGeoCollar = new THREE.SphereGeometry(L.rRivet * 0.9, 8, 6);
        for (let r = 0; r < 4; r++) {
            const ang = (r / 4) * Math.PI * 2 + idx * 0.4;
            const rv = makeMesh(`horn_collar_rivet_${tag}_${r}`, rivetGeoCollar, matBrass, false);
            rv.position.set(
                sgn * 0.010 * S,
                Math.sin(ang) * L.rHornBase * 1.28,
                Math.cos(ang) * L.rHornBase * 1.28
            );
            hornGroup.add(rv);
        }
    }

    const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorPivotY, L.visorPivotZ], {
        role: 'visor_flip',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_open_offset', {
        rot: [-openAmount * (74 * Math.PI / 180), 0, 0]
    });

    const visorShellGeo = makeHelmetVisor(L.headH, {
        ...helmCfg,
        visorStyle: 'combat_goggle',
        faceOpenHalfWDeg: 50,
        faceTopElevDeg: 18,
        faceBotElevDeg: -4,
        visorThick: 0.013 * S,
        domeBulge: 0.016 * S,
        noseNotch: 0.34,
        pivotOrigin: [0, L.visorPivotY - L.headCenterY, L.visorPivotZ]
    });
    const visorShield = markNamedPart(makeMesh('visor_spectacle_guard', visorShellGeo, matIron));
    visorOffset.add(visorShield);

    const nasalAnchor = evalDomePt(0, 6, 0.022 * S);
    const nasalBar = markNamedPart(makeMesh('visor_nasal_bar', makeRoundedBox(0.028 * S, 0.118 * S, 0.018 * S, 0.006 * S, 2, 2.3, 0.82), matBrass));
    nasalBar.position.set(
        nasalAnchor[0],
        nasalAnchor[1] - L.visorPivotY - 0.032 * S,
        nasalAnchor[2] - L.visorPivotZ + 0.006 * S
    );
    nasalBar.rotation.x = 0.08;
    visorOffset.add(nasalBar);

    const trunnionGeo = makeLatheProfile([
        [0, -0.016 * S],
        [0.024 * S, -0.014 * S],
        [0.024 * S, 0.014 * S],
        [0.014 * S, 0.020 * S],
        [0, 0.022 * S]
    ], 12);
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trPt = evalDomePt(sgn * 86, 8, 0.002 * S);
        const trunnion = makeMesh(`visor_trunnion_${tag}`, trunnionGeo, matBrass);
        trunnion.position.set(trPt[0], trPt[1] - L.visorPivotY, trPt[2] - L.visorPivotZ);
        trunnion.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        visorOffset.add(trunnion);
    }

    if (hasCheekGuards) {
        const cheekGeo = makeCurvedPatch(0.095 * S, 0.145 * S, 0.014 * S, 0.24, 0.08, { segX: 8, segY: 8, oval: 0.35 });
        const trimGeo = makeRoundedBox(0.082 * S, 0.020 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const chinStrapGeo = makeRoundedBox(0.022 * S, 0.075 * S, 0.009 * S, 0.003 * S, 2, 2.2);
        const rivetCheekGeo = new THREE.SphereGeometry(L.rRivet * 0.85, 8, 6);

        for (const sgn of [1, -1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const hingePt = evalDomePt(sgn * 92, 0, 0.004 * S);
            const earPivot = markNamedPart(mountPivotAtLocal(`earflap_${tag}_pivot`, animGroup, hingePt, {
                role: 'cheekguard_hinge',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: sgn > 0 ? { z: [-5, 35] } : { z: [-35, 5] }
            }));
            const cheekOffset = makeOffsetGroup(earPivot, `earflap_${tag}_offset`, {
                rot: [0, 0, sgn * 0.06]
            });

            const hingeTab = makeMesh(`cheek_hinge_tab_${tag}`, makeRoundedBox(0.016 * S, 0.036 * S, 0.044 * S, 0.005 * S, 2, 2.3), matLeather);
            hingeTab.position.set(sgn * 0.004 * S, -0.006 * S, 0);
            cheekOffset.add(hingeTab);

            const plate = markNamedPart(makeMesh(`cheekguard_plate_${tag}`, cheekGeo, matIron));
            plate.position.set(sgn * 0.008 * S, -0.082 * S, 0.014 * S);
            plate.rotation.y = sgn * (Math.PI * 0.5 - 0.18);
            cheekOffset.add(plate);

            const trim = makeMesh(`cheekguard_trim_${tag}`, trimGeo, matBrass);
            trim.position.set(sgn * 0.012 * S, -0.146 * S, 0.018 * S);
            trim.rotation.y = sgn * (Math.PI * 0.5 - 0.18);
            cheekOffset.add(trim);

            const strap = makeMesh(`cheekguard_strap_${tag}`, chinStrapGeo, matLeather);
            strap.position.set(-sgn * 0.006 * S, -0.178 * S, 0.020 * S);
            strap.rotation.z = -sgn * 0.34;
            cheekOffset.add(strap);

            for (const ry of [-0.042 * S, -0.112 * S]) {
                const rv = makeMesh(`cheek_rivet_${tag}_${ry > -0.08 * S ? 'top' : 'bot'}`, rivetCheekGeo, matBrass, false);
                rv.position.set(sgn * 0.018 * S, ry, 0.022 * S);
                cheekOffset.add(rv);
            }
        }
    }

    const napeUpperPt = evalDomePt(180, -10, 0.010 * S);
    const napeUpper = markNamedPart(makeMesh('helm_nape_plate_upper', makeCurvedPatch(0.22 * S, 0.072 * S, 0.015 * S, -0.30, 0.05, { segX: 10, segY: 6 }), matIron));
    napeUpper.position.set(napeUpperPt[0], napeUpperPt[1], napeUpperPt[2]);
    napeUpper.rotation.x = 0.24;
    animGroup.add(napeUpper);

    const napeLowerPt = evalDomePt(180, -22, 0.020 * S);
    const napeLower = makeMesh('helm_nape_plate_lower', makeCurvedPatch(0.24 * S, 0.068 * S, 0.015 * S, -0.28, 0.04, { segX: 10, segY: 6 }), matIron);
    napeLower.position.set(napeLowerPt[0], napeLowerPt[1] - 0.018 * S, napeLowerPt[2] - 0.010 * S);
    napeLower.rotation.x = 0.34;
    animGroup.add(napeLower);

    const napeFurPad = makeMesh('helm_nape_fur_liner', makeRoundedBox(0.20 * S, 0.042 * S, 0.024 * S, 0.010 * S, 2, 2.5), matFur);
    napeFurPad.position.set(0, napeLowerPt[1] - 0.046 * S, napeLowerPt[2] + 0.008 * S);
    animGroup.add(napeFurPad);

    const napeMedallionPt = evalDomePt(180, 12, 0.016 * S);
    const napeMedallionGeo = makeLatheProfile([
        [0, -0.010 * S],
        [0.044 * S, -0.008 * S],
        [0.044 * S, 0.008 * S],
        [0.038 * S, 0.012 * S],
        [0, 0.012 * S]
    ], 16);
    const napeMedallion = markNamedPart(makeMesh('helm_nape_medallion', napeMedallionGeo, matBrass));
    napeMedallion.position.set(napeMedallionPt[0], napeMedallionPt[1], napeMedallionPt[2]);
    napeMedallion.rotation.x = -Math.PI * 0.5 + 0.18;
    animGroup.add(napeMedallion);

    mountSurfaceDecal('nape_norse_decal', napeMedallion, decalNorseMat, [0.068 * S, 0.068 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto'
    });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const browRivetAzs = [-150, -120, -55, -28, 28, 55, 120, 150];
    for (const [idx, az] of browRivetAzs.entries()) {
        const el = 10 - 10 * Math.pow(Math.abs(az) / 180, 1.35);
        const rp = evalDomePt(az, el, 0.020 * S);
        const rv = makeMesh(`brow_rivet_${idx}`, rivetGeo, matBrass, false);
        rv.position.set(rp[0], rp[1], rp[2]);
        animGroup.add(rv);
    }

    const crestRivetEls = [44, 68, 118, 144];
    for (const [idx, deg] of crestRivetEls.entries()) {
        const az = deg <= 90 ? 0 : 180;
        const el = deg <= 90 ? deg : 180 - deg;
        const rp = evalDomePt(az, el, 0.024 * S);
        const rv = makeMesh(`crest_rivet_${idx}`, rivetGeo, matBrass, false);
        rv.position.set(rp[0], rp[1], rp[2]);
        animGroup.add(rv);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_helm_dome',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY + L.headH * 0.14, -0.01 * S],
        radius: 0.24 * S * fitClearance,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_horn_l',
        type: 'box',
        parentNode: animGroup,
        center: [0.30 * S * hornScale, L.headCenterY + 0.24 * S * hornScale, 0.05 * S],
        rot: [0, 0, 0.42],
        halfExtents: [0.12 * S * hornScale, 0.16 * S * hornScale, 0.08 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_horn_r',
        type: 'box',
        parentNode: animGroup,
        center: [-0.28 * S * hornScale, L.headCenterY + 0.22 * S * hornScale, 0.05 * S],
        rot: [0, 0, -0.42],
        halfExtents: [0.11 * S * hornScale, 0.14 * S * hornScale, 0.08 * S],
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