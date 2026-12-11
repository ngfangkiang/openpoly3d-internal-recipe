// Asset: ribbon_award | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Ceremonial 3D rosette ribbon award with sculpted pleats, gilded bezel, swallowtail streamers, optional laurel wreath & velvet pedestal.

export const meta = {
    id: 'ribbon_award',
    name: 'Ceremonial Ribbon Award',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'award_badge'],
    sceneTags: ['ui', 'icon', 'award', 'ribbon', 'rosette', 'badge', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_blue', options: ['royal_blue', 'crimson_honor', 'emerald_laurel', 'imperial_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tailLength: { type: 'number', group: 'proportion', default: 0.56, min: 0.42, max: 0.70, step: 0.07 },
        hasLaurelWreath: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Blue First Place',
            values: { colorway: 'royal_blue', accentColor: '', tailLength: 0.56, hasLaurelWreath: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Emerald Badge',
            values: { colorway: 'emerald_laurel', accentColor: '', tailLength: 0.42, hasLaurelWreath: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Imperial Rosette',
            values: { colorway: 'imperial_gold', accentColor: '', tailLength: 0.70, hasLaurelWreath: true, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Illuminated Award',
            values: { colorway: 'royal_blue', accentColor: '#00E5FF', tailLength: 0.63, hasLaurelWreath: true, hasPedestal: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crimson Wall Rosette',
            values: { colorway: 'crimson_honor', accentColor: '#FF9E2C', tailLength: 0.49, hasLaurelWreath: true, hasPedestal: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['trophy_cup_award', 'laurel_medal_badge', 'star_rank_emblem', 'certificate_scroll_badge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_blue', 'crimson_honor', 'emerald_laurel', 'imperial_gold'], 'royal_blue');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tailLength = clamp(options.tailLength, 0.42, 0.70, 0.56);
    const hasLaurelWreath = options.hasLaurelWreath !== undefined ? Boolean(options.hasLaurelWreath) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, tailLength, hasLaurelWreath, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        royal_blue: { ribbon: '#2F6FD6', trim: '#1B428A', gold: '#D8A648', enamel: '#FFF6E5', wood: '#4E3422', velvet: '#1A2D54', glow: '#00E5FF' },
        crimson_honor: { ribbon: '#C93B4B', trim: '#7E1E2C', gold: '#DCA94C', enamel: '#FFF5E8', wood: '#462A22', velvet: '#4A1822', glow: '#FF9E2C' },
        emerald_laurel: { ribbon: '#2E8B57', trim: '#1B5A38', gold: '#D6A44A', enamel: '#F4FBF6', wood: '#3E3024', velvet: '#183D2A', glow: '#3FB950' },
        imperial_gold: { ribbon: '#C89232', trim: '#8A5C18', gold: '#E6BD62', enamel: '#262B36', wood: '#3A261A', velvet: '#3B2814', glow: '#FFD166' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_blue;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = 0.14 * S;
    const padTopY = 0.016 * S + plinthH + 0.020 * S;
    const baseTopY = hasPedestal ? padTopY : 0;
    const rRosette = 0.34 * S;
    const tailLen = tailLength * S;
    const rosetteY = baseTopY + (hasPedestal ? 0.065 * S : 0.025 * S) + tailLen + rRosette * 0.46;

    const L = strictLayout({
        S,
        plinthW: 0.66 * S,
        plinthH,
        plinthD: 0.44 * S,
        padTopY,
        baseTopY,
        rRosette,
        rInnerPleat: 0.26 * S,
        rBezel: 0.215 * S,
        rEnamel: 0.172 * S,
        rBackCap: 0.16 * S,
        tailLen,
        tailW: 0.148 * S,
        tailThick: 0.022 * S,
        rosetteY,
        ribbonAnchorY: rosetteY - rRosette * 0.46,
        stemZ: -0.118 * S
    });

    const matRibbon = makeMat('mat_ribbon_cloth', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matRibbonTrim = makeMat('mat_ribbon_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matGold = makeMat('mat_award_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matEnamel = makeMat('mat_award_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.70
    });
    const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.78, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'secondary_trim', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_award_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_blue;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ribbon_cloth) matByName.mat_ribbon_cloth.color.set(p.ribbon);
        if (matByName.mat_ribbon_trim) matByName.mat_ribbon_trim.color.set(p.trim);
        if (matByName.mat_award_gold) matByName.mat_award_gold.color.set(p.gold);
        if (matByName.mat_award_enamel) matByName.mat_award_enamel.color.set(p.enamel);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_award_gem) {
            matByName.mat_award_gem.color.set(g);
            setDayEmissive(matByName.mat_award_gem, g, 0.28);
            setNightEmissive(matByName.mat_award_gem, g, 1.45);
        }
    });

    const outerScallopPts = [];
    const outerSegs = 72;
    const pleatWaves = 18;
    for (let i = 0; i < outerSegs; i++) {
        const a = (i / outerSegs) * Math.PI * 2;
        const r = L.rRosette * (0.925 + 0.075 * Math.cos(pleatWaves * a));
        outerScallopPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const rosetteOuter = markNamedPart(makeMesh(
        'rosette_outer_pleat',
        makeBeveledExtrude(outerScallopPts, 0.062 * S, 0.014 * S, { axis: 'z', bevelSegments: 3 }),
        matRibbon
    ));
    rosetteOuter.position.set(0, L.rosetteY, 0);
    animGroup.add(rosetteOuter);

    const innerScallopPts = [];
    for (let i = 0; i < outerSegs; i++) {
        const a = (i / outerSegs) * Math.PI * 2;
        const r = L.rInnerPleat * (0.93 + 0.07 * Math.cos(pleatWaves * a + Math.PI));
        innerScallopPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const rosetteInner = markNamedPart(makeMesh(
        'rosette_inner_pleat',
        makeBeveledExtrude(innerScallopPts, 0.044 * S, 0.010 * S, { axis: 'z', bevelSegments: 2 }),
        matRibbonTrim
    ));
    rosetteInner.position.set(0, L.rosetteY, 0.036 * S);
    animGroup.add(rosetteInner);

    const backHousingGeo = makeLatheProfile([
        [0, 0],
        [L.rBezel * 0.96, 0],
        [L.rBezel * 0.98, 0.014 * S],
        [L.rBackCap * 1.12, 0.036 * S],
        [L.rBackCap, 0.048 * S],
        [0, 0.048 * S]
    ], 28);
    const rosetteBackHousing = markNamedPart(makeMesh('rosette_back_housing', backHousingGeo, matGold));
    rosetteBackHousing.rotation.x = -Math.PI * 0.5;
    rosetteBackHousing.position.set(0, L.rosetteY, -0.024 * S);
    animGroup.add(rosetteBackHousing);

    const matRearSeal = makeCanvasDecal('mat_rear_seal_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#2A2218';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E6BD62';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HONOR', cx, cy - 26, w * 0.58);
        ctx2d.fillStyle = '#E6BD62';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('NO. 1', cx, cy + 30, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true, transparent: true, roughness: 0.42, metalness: 0.22 });
    mountSurfaceDecal('rosette_rear_seal_decal', rosetteBackHousing, matRearSeal, [0.22 * S, 0.22 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const pinY = L.rosetteY + 0.175 * S;
    const pinZ = -0.056 * S;
    const pinBar = makeMesh('rosette_pin_bar', makeRoundedBox(0.24 * S, 0.016 * S, 0.016 * S, 0.005 * S, 2, 2.4), matGold);
    pinBar.position.set(0, pinY, pinZ);
    const pinHinge = makeMesh('rosette_pin_hinge', makeRoundedBox(0.032 * S, 0.034 * S, 0.030 * S, 0.006 * S, 2, 2.4), matGold);
    pinHinge.position.set(-0.115 * S, pinY, pinZ + 0.010 * S);
    const pinClasp = makeMesh('rosette_pin_clasp', makeRoundedBox(0.034 * S, 0.036 * S, 0.032 * S, 0.006 * S, 2, 2.4), matGold);
    pinClasp.position.set(0.115 * S, pinY, pinZ + 0.010 * S);
    animGroup.add(pinBar, pinHinge, pinClasp);

    const bezelGeo = makeLatheProfile([
        [0, 0],
        [L.rBezel * 0.96, 0],
        [L.rBezel, 0.016 * S],
        [L.rBezel, 0.044 * S],
        [L.rBezel * 0.92, 0.058 * S],
        [L.rEnamel * 1.02, 0.058 * S],
        [L.rEnamel * 0.98, 0.046 * S],
        [0, 0.046 * S]
    ], 32);
    const medallionBezel = markNamedPart(makeMesh('medallion_bezel', bezelGeo, matGold));
    medallionBezel.rotation.x = Math.PI * 0.5;
    medallionBezel.position.set(0, L.rosetteY, 0.044 * S);
    animGroup.add(medallionBezel);

    const enamelGeo = makeLatheProfile([
        [0, 0],
        [L.rEnamel, 0],
        [L.rEnamel, 0.018 * S],
        [L.rEnamel * 0.95, 0.024 * S],
        [0, 0.024 * S]
    ], 32);
    const medallionEnamel = markNamedPart(makeMesh('medallion_enamel_disc', enamelGeo, matEnamel));
    medallionEnamel.rotation.x = Math.PI * 0.5;
    medallionEnamel.position.set(0, L.rosetteY, 0.074 * S);
    animGroup.add(medallionEnamel);

    const innerRingGeo = new THREE.TorusGeometry(L.rEnamel * 0.84, 0.009 * S, 8, 28);
    const innerRing = makeMesh('medallion_inner_ring', innerRingGeo, matGold);
    innerRing.position.set(0, L.rosetteY, 0.098 * S);
    animGroup.add(innerRing);
    innerRingGeo.dispose();

    const rStud = 0.013 * S;
    const studGeo = new THREE.SphereGeometry(rStud, 8, 6);
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const stud = makeMesh(`bezel_stud_${i}`, studGeo, matGold);
        stud.position.set(Math.cos(a) * L.rBezel * 0.91, L.rosetteY + Math.sin(a) * L.rBezel * 0.91, 0.100 * S);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.rosetteY, 0.104 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], idleMotion: { swayAmpDeg: 5, swayHz: 0.6 }
    }));

    const starPts = [];
    const rStarOut = L.rEnamel * 0.68;
    const rStarIn = rStarOut * 0.42;
    for (let i = 0; i < 10; i++) {
        const a = Math.PI * 0.5 + (i / 10) * Math.PI * 2;
        const r = i % 2 === 0 ? rStarOut : rStarIn;
        starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const starMesh = markNamedPart(makeMesh(
        'award_star_body',
        bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.022 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 })),
        matGold
    ));
    starMesh.position.set(0, 0, 0.004 * S);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    const starGem = markNamedPart(makeMesh('award_star_gem', gemGeo, matGem, false));
    starGem.scale.set(1, 1, 0.55);
    starGem.position.set(0, 0, 0.022 * S);
    corePivot.add(starMesh, starGem);

    const topClasp = makeMesh('award_top_clasp_cap', makeRoundedBox(0.085 * S, 0.048 * S, 0.068 * S, 0.012 * S, 2, 2.5), matGold);
    topClasp.position.set(0, L.rosetteY + L.rRosette * 0.93, 0.006 * S);
    const bailGeo = new THREE.TorusGeometry(0.044 * S, 0.012 * S, 8, 20);
    const bailMesh = makeMesh('award_top_bail_ring', bailGeo, matGold);
    bailMesh.position.set(0, L.rosetteY + L.rRosette * 0.93 + 0.042 * S, 0.006 * S);
    animGroup.add(topClasp, bailMesh);
    bailGeo.dispose();

    const halfTW = L.tailW * 0.5;
    const notchH = L.tailW * 0.58;
    const tailPts = [
        [-halfTW, 0.07 * S],
        [halfTW, 0.07 * S],
        [halfTW * 1.08, -L.tailLen],
        [0, -L.tailLen + notchH],
        [-halfTW * 1.08, -L.tailLen]
    ];
    const tailGeo = makeBeveledExtrude(tailPts, L.tailThick, 0.005 * S, { axis: 'z', bevelSegments: 2 });
    const trimBarGeo = makeRoundedBox(0.014 * S, L.tailLen + 0.02 * S, L.tailThick + 0.008 * S, 0.004 * S, 2, 2.4);
    const tipBandGeo = makeRoundedBox(L.tailW * 0.72, 0.024 * S, L.tailThick + 0.010 * S, 0.005 * S, 2, 2.4);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tPivot = markNamedPart(mountPivotAtLocal(`tassel_${side}_pivot`, animGroup, [sgn * 0.076 * S, L.ribbonAnchorY, -0.022 * S], {
            role: 'ribbon_tail', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 18], z: [-10, 10] },
            idleMotion: { swayAmpDeg: 3.5, swayHz: 0.7 }
        }));
        const tOffset = makeOffsetGroup(tPivot, `tassel_${side}_offset`, {
            rot: [-0.07, 0, sgn * 0.24], pos: [0, 0, 0]
        });
        const tMesh = makeMesh(`ribbon_tail_${side}_body`, tailGeo, matRibbon);
        const trimL = makeMesh(`ribbon_tail_${side}_trim_l`, trimBarGeo, matGold);
        trimL.position.set(halfTW * 0.86, -L.tailLen * 0.48, 0);
        const trimR = makeMesh(`ribbon_tail_${side}_trim_r`, trimBarGeo, matGold);
        trimR.position.set(-halfTW * 0.86, -L.tailLen * 0.48, 0);
        const tipAccent = makeMesh(`ribbon_tail_${side}_band`, tipBandGeo, matGold);
        tipAccent.position.set(0, -L.tailLen + notchH + 0.055 * S, 0);
        tOffset.add(tMesh, trimL, trimR, tipAccent);
    }
    tailGeo.dispose();
    trimBarGeo.dispose();
    tipBandGeo.dispose();

    if (hasLaurelWreath) {
        const leafPts = [
            [0, 0],
            [0.026 * S, 0.036 * S],
            [0.020 * S, 0.078 * S],
            [0, 0.105 * S],
            [-0.020 * S, 0.078 * S],
            [-0.026 * S, 0.036 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
        const rWreath = L.rRosette * 1.06;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const arcPts = [];
            for (let i = 0; i <= 8; i++) {
                const u = i / 8;
                const ang = (-0.34 + u * 0.86) * Math.PI;
                arcPts.push([sgn * Math.cos(ang) * rWreath, L.rosetteY + Math.sin(ang) * rWreath, 0.034 * S]);
            }
            const stemMesh = makeMesh(
                `laurel_stem_${side}`,
                makeTaperedTube(arcPts, [0.016 * S, 0.013 * S, 0.008 * S], 14, 8, { profile: 'round' }),
                matGold
            );
            animGroup.add(stemMesh);

            for (let j = 0; j < 6; j++) {
                const u = 0.10 + (j / 5) * 0.78;
                const ang = (-0.34 + u * 0.86) * Math.PI;
                const lx = sgn * Math.cos(ang) * rWreath;
                const ly = L.rosetteY + Math.sin(ang) * rWreath;
                const leaf = makeMesh(`laurel_leaf_${side}_${j}`, leafGeo, matGold);
                leaf.position.set(lx, ly, 0.038 * S);
                leaf.rotation.set(0.18, sgn * -0.22, sgn * (ang - Math.PI * 0.5 + 0.35));
                animGroup.add(leaf);
            }
        }
        leafGeo.dispose();

        const crownGem = makeMesh('laurel_crown_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))), matGem, false);
        crownGem.position.set(0, L.rosetteY + L.rRosette * 0.93, 0.042 * S);
        animGroup.add(crownGem);
    }

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'award_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness),
            matWood
        ));
        plinth.position.set(0, 0.016 * S + L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const velvetPad = makeMesh(
            'award_plinth_velvet',
            makeRoundedBox(L.plinthW * 0.86, 0.022 * S, L.plinthD * 0.80, 0.009 * S, 2, 2.4),
            matVelvet
        );
        velvetPad.position.set(0, 0.016 * S + L.plinthH + 0.009 * S, 0);
        animGroup.add(velvetPad);

        const footGeo = makeRoundedBox(0.095 * S, 0.020 * S, 0.095 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGold);
                foot.position.set(sx * L.plinthW * 0.39, 0.010 * S, sz * L.plinthD * 0.36);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh(
            'award_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.5),
            matGold
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_award_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181410';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.gold;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('FIRST PLACE', w * 0.5, h * 0.42, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('EXCELLENCE AWARD', w * 0.5, h * 0.74, w - 72);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('award_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stemH = L.rosetteY - L.padTopY + 0.03 * S;
        const standStem = markNamedPart(makeMesh(
            'award_stand_stem',
            makeRoundedBox(0.062 * S, stemH, 0.052 * S, 0.014 * S, 2, 2.5),
            matGold
        ));
        standStem.position.set(0, L.padTopY - 0.01 * S + stemH * 0.5, L.stemZ);
        const stemCollar = makeMesh('award_stand_collar', makeRoundedBox(0.14 * S, 0.034 * S, 0.12 * S, 0.012 * S, 2, 2.4), matGold);
        stemCollar.position.set(0, L.padTopY + 0.012 * S, L.stemZ);
        const standBracket = makeStrutBetween(
            'award_stand_bracket',
            [0, L.rosetteY, L.stemZ],
            [0, L.rosetteY, -0.042 * S],
            0.028 * S,
            matGold,
            { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
        );
        const rearTrimPanel = makeMesh(
            'award_plinth_rear_trim',
            makeRecessedPanel(L.plinthW * 0.54, L.plinthH * 0.54, 0.030 * S, 0.022 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }),
            matGold
        );
        rearTrimPanel.position.set(0, 0.016 * S + L.plinthH * 0.5, -L.plinthD * 0.5 + 0.006 * S);
        animGroup.add(standStem, stemCollar, standBracket, rearTrimPanel);
    }

    addSocket('label_anchor', animGroup, [0, L.rosetteY + L.rRosette + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_ribbon_award_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}