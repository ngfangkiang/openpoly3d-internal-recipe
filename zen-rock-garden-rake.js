// Asset: zen_rock_garden_rake | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Two-handed Japanese karesansui wooden garden rake with mortise crossbar, sculpted tines, jade charm & skinned silk tassel.
export const meta = {
    id: 'zen_rock_garden_rake',
    name: 'Zen Rock Garden Rake',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'zen_raking_tool', 'energy_core'],
    sceneTags: ['rake', 'zen', 'garden', 'karesansui', 'japan', 'wood', 'tool', 'staff', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'hinoki', options: ['hinoki', 'bamboo', 'lacquer'] },
        shaftLength: { type: 'number', group: 'proportion', default: 1.28, min: 0.96, max: 1.56, step: 0.12 },
        headWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.06 },
        tineCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasShrineTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Kyoto Temple Rake', values: { woodFinish: 'hinoki', shaftLength: 1.28, headWidth: 0.48, tineCount: 7, hasShrineTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bonsai Sand Comb', values: { woodFinish: 'bamboo', shaftLength: 0.96, headWidth: 0.36, tineCount: 5, hasShrineTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Karesansui Rake', values: { woodFinish: 'hinoki', shaftLength: 1.56, headWidth: 0.62, tineCount: 9, hasShrineTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Shrine Rake', values: { woodFinish: 'lacquer', shaftLength: 1.32, headWidth: 0.50, tineCount: 7, hasShrineTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Ripple Rake', values: { woodFinish: 'bamboo', shaftLength: 1.16, headWidth: 0.60, tineCount: 9, hasShrineTassel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['zen_stone_lantern', 'karesansui_sand_garden', 'bamboo_shishi_odoshi', 'wooden_temple_bucket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, wrapRibbonOnSurface,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeRecessedPanel,
        makeFaceted, makeSmoothBlob, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['hinoki', 'bamboo', 'lacquer'], 'hinoki');
    const shaftLength = clamp(options.shaftLength, 0.96, 1.56, 1.28);
    const headWidth = clamp(options.headWidth, 0.36, 0.62, 0.48);
    const rawTines = clampInt(options.tineCount, 5, 9, 7);
    const tineCount = rawTines % 2 === 0 ? Math.min(9, rawTines + 1) : rawTines;
    const hasShrineTassel = options.hasShrineTassel !== undefined ? Boolean(options.hasShrineTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, shaftLength, headWidth, tineCount, hasShrineTassel, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        hinoki: { wood: '#C69258', darkWood: '#6E4726', metal: '#D4A24C', wrap: '#3B5B4A', tassel: '#C93B4B', jade: '#4ECDC4' },
        bamboo: { wood: '#D6B46C', darkWood: '#7A5C2E', metal: '#B8C4D0', wrap: '#5A3A22', tassel: '#2F6FD6', jade: '#56E39F' },
        lacquer: { wood: '#8E2B2B', darkWood: '#2E2624', metal: '#D4A24C', wrap: '#2E333B', tassel: '#E2C285', jade: '#FF9E2C' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.hinoki;

    const headBaseY = (shaftLength - 0.14) * S;
    const headH = 0.082 * S;
    const tineLen = 0.148 * S;
    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.024 * S,
        rShaft: 0.021 * S,
        offhandY: Math.min(0.42 * S, headBaseY * 0.44),
        braceBaseY: headBaseY - 0.25 * S,
        headBaseY,
        headCenterY: headBaseY + headH * 0.5,
        headTopY: headBaseY + headH,
        headW: headWidth * S,
        headHalfW: headWidth * 0.5 * S,
        headH,
        headThickX: 0.058 * S,
        tineCount,
        tineLen,
        tineBaseZ: 0.032 * S,
        tineThickX: 0.034 * S,
        braceSpanZ: headWidth * 0.34 * S,
        rBrace: 0.014 * S,
        rGem: 0.032 * S,
        rRivet: 0.0085 * S,
        tipY: headBaseY + headH + tineLen
    });

    const matWood = makeMat('mat_rake_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matDarkWood = makeMat('mat_rake_darkwood', 'wood_natural', {
        color: pal.darkWood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_rake_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWrap = makeMat('mat_rake_wrap', 'cloth_accent', {
        color: pal.wrap, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTassel = makeMat('mat_rake_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matJade = makeMat('mat_rake_jade', 'emissive_core', {
        color: pal.jade, roughness: 0.10, metalness: 0.12,
        emissive: pal.jade, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: pal.jade, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.jade, nightEmissiveIntensity: 1.4
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.hinoki;
        if (matByName.mat_rake_wood) matByName.mat_rake_wood.color.set(p.wood);
        if (matByName.mat_rake_darkwood) matByName.mat_rake_darkwood.color.set(p.darkWood);
        if (matByName.mat_rake_metal) matByName.mat_rake_metal.color.set(p.metal);
        if (matByName.mat_rake_wrap) matByName.mat_rake_wrap.color.set(p.wrap);
        if (matByName.mat_rake_tassel) matByName.mat_rake_tassel.color.set(p.tassel);
        if (matByName.mat_rake_jade) {
            matByName.mat_rake_jade.color.set(p.jade);
            setDayEmissive(matByName.mat_rake_jade, p.jade, 0.28);
            setNightEmissive(matByName.mat_rake_jade, p.jade, 1.4);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matWrap, metal: matMetal, gem: matJade }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const shaftY0 = gripRes.topY - 0.02 * S;
    const shaftY1 = L.headBaseY + 0.03 * S;
    const shaftSpan = shaftY1 - shaftY0;
    const shaftProfile = [[0, shaftY0], [L.rShaft * 0.96, shaftY0]];
    const nodeFracs = [0.22, 0.50, 0.76];
    for (const f of nodeFracs) {
        const ny = shaftY0 + shaftSpan * f;
        shaftProfile.push([L.rShaft * 0.98, ny - 0.016 * S]);
        shaftProfile.push([L.rShaft * 1.15, ny]);
        shaftProfile.push([L.rShaft * 0.98, ny + 0.016 * S]);
    }
    shaftProfile.push([L.rShaft * 1.06, shaftY1], [0, shaftY1]);
    const shaftGeo = makeLatheProfile(shaftProfile, 16);
    const shaftMesh = markNamedPart(makeMesh('rake_bamboo_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const offhandWrapLen = 0.16 * S;
    const offhandGeo = wrapRibbonOnSurface(L.rShaft + 0.002 * S, L.offhandY - offhandWrapLen * 0.5, L.offhandY + offhandWrapLen * 0.5, {
        turns: 4.5, samples: 44, thickness: 0.0055 * S, width: 0.017 * S, embed: 0.002 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('rake_offhand_wrap', offhandGeo, matWrap)));
    offhandGeo.dispose();

    for (const [idx, sy] of [L.offhandY - offhandWrapLen * 0.5 - 0.006 * S, L.offhandY + offhandWrapLen * 0.5 + 0.006 * S].entries()) {
        const ferrGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S], [L.rShaft * 1.24, -0.014 * S], [L.rShaft * 1.32, 0], [L.rShaft * 1.24, 0.014 * S], [0, 0.014 * S]
        ], 14), 0.12);
        const ferr = makeMesh(`rake_offhand_ferrule_${idx}`, ferrGeo, matMetal);
        ferr.position.set(0, sy, 0);
        animGroup.add(ferr);
        ferrGeo.dispose();
    }

    const braceCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.030 * S], [L.rShaft * 1.48, -0.030 * S], [L.rShaft * 1.62, -0.012 * S],
        [L.rShaft * 1.62, 0.012 * S], [L.rShaft * 1.48, 0.030 * S], [0, 0.030 * S]
    ], 14), 0.14);
    const braceCollar = markNamedPart(makeMesh('rake_brace_collar', braceCollarGeo, matDarkWood));
    braceCollar.position.set(0, L.braceBaseY, 0);
    animGroup.add(braceCollar);
    braceCollarGeo.dispose();

    const braceBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rShaft * 1.70, -0.012 * S], [L.rShaft * 1.72, 0], [L.rShaft * 1.70, 0.012 * S], [0, 0.012 * S]
    ], 14), 0.14);
    const braceBand = makeMesh('rake_brace_band', braceBandGeo, matMetal);
    braceBand.position.set(0, L.braceBaseY, 0);
    animGroup.add(braceBand);
    braceBandGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.18, 0.105 * S, 0.118 * S, 0.014 * S, 2, 2.45), 0.12);
    const neckCollar = markNamedPart(makeMesh('rake_neck_collar', neckCollarGeo, matDarkWood));
    neckCollar.position.set(0, L.headBaseY - 0.032 * S, 0);
    animGroup.add(neckCollar);
    neckCollarGeo.dispose();

    const mortisePlateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.headThickX * 1.24, 0.056 * S, 0.088 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '+x' }), 0.14);
    const mortisePlate = makeMesh('rake_mortise_plate', mortisePlateGeo, matMetal);
    mortisePlate.position.set(0.006 * S, L.headBaseY - 0.032 * S, 0);
    animGroup.add(mortisePlate);
    mortisePlateGeo.dispose();

    const knotGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 0.9, scaleY: 1.1, scaleZ: 0.9, seed: 17 });
    const tieRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const tieRing = makeMesh('rake_side_tie_ring', tieRingGeo, matMetal);
    tieRing.position.set(0, L.headBaseY - 0.042 * S, 0.068 * S);
    tieRing.rotation.y = Math.PI * 0.5;
    animGroup.add(tieRing);
    const knotMesh = makeMesh('rake_side_hemp_knot', knotGeo, matWrap);
    knotMesh.position.set(0, L.headBaseY - 0.042 * S, 0.058 * S);
    animGroup.add(knotMesh);
    tieRingGeo.dispose();
    knotGeo.dispose();

    const hw = L.headHalfW;
    const hh = L.headH * 0.5;
    const crossbarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, -hh * 0.82], [-hw * 0.55, -hh], [0, -hh * 1.08], [hw * 0.55, -hh], [hw, -hh * 0.82],
        [hw * 0.98, hh * 0.88], [hw * 0.50, hh], [0, hh * 1.06], [-hw * 0.50, hh], [-hw * 0.98, hh * 0.88]
    ], L.headThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }), 0.12);
    const crossbarMesh = markNamedPart(makeMesh('rake_crossbar_head', crossbarGeo, matWood));
    crossbarMesh.position.set(0, L.headCenterY, 0);
    animGroup.add(crossbarMesh);
    crossbarGeo.dispose();

    const spineCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 0.72, 0.022 * S, L.headW * 0.92, 0.007 * S, 2, 2.4), 0.12);
    const spineCap = makeMesh('rake_crossbar_spine', spineCapGeo, matDarkWood);
    spineCap.position.set(0, L.headTopY + 0.004 * S, 0);
    animGroup.add(spineCap);
    spineCapGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sz of [-1, 1]) {
        const sideTag = sz > 0 ? 'f' : 'b';
        const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.08, L.headH * 0.92, 0.030 * S, 0.009 * S, 2, 2.45), 0.14);
        const endCap = makeMesh(`rake_head_endcap_${sideTag}`, endCapGeo, matMetal);
        endCap.position.set(0, L.headCenterY, sz * (hw - 0.006 * S));
        animGroup.add(endCap);
        endCapGeo.dispose();

        makeStrutBetween(
            `rake_brace_${sideTag}`,
            [0, L.braceBaseY + 0.006 * S, sz * (L.rShaft * 0.8)],
            [0, L.headBaseY + 0.014 * S, sz * L.braceSpanZ],
            [L.rBrace * 1.05, L.rBrace * 0.92],
            matWood,
            { embed: 0.020 * S, radialSeg: 10, parent: animGroup }
        );

        const wingBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headThickX * 1.14, L.headH * 0.56, 0.046 * S, 0.008 * S, 2, 2.4), 0.14);
        const wingBracket = makeMesh(`rake_wing_bracket_${sideTag}`, wingBracketGeo, matDarkWood);
        wingBracket.position.set(0, L.headBaseY + 0.008 * S, sz * L.braceSpanZ);
        animGroup.add(wingBracket);
        wingBracketGeo.dispose();

        for (const sx of [-1, 1]) {
            const riv = makeMesh(`rake_collar_rivet_${sx > 0 ? 'l' : 'r'}_${sideTag}`, rivetGeo, matMetal);
            riv.position.set(sx * (L.headThickX * 0.59), L.headBaseY - 0.030 * S, sz * 0.034 * S);
            animGroup.add(riv);

            const wRiv = makeMesh(`rake_wing_rivet_${sx > 0 ? 'l' : 'r'}_${sideTag}`, rivetGeo, matMetal);
            wRiv.position.set(sx * (L.headThickX * 0.57), L.headBaseY + 0.008 * S, sz * L.braceSpanZ);
            animGroup.add(wRiv);
        }
    }
    rivetGeo.dispose();

    const ensoDecalMat = makeCanvasDecal('mat_rake_enso_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.darkWood;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.48, w * 0.30, 0.35, Math.PI * 1.92);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 5;
        for (let row = 0; row < 3; row++) {
            const wy = h * (0.76 + row * 0.075);
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.14, wy);
            ctx2d.bezierCurveTo(w * 0.36, wy - 8, w * 0.64, wy + 8, w * 0.86, wy);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.tassel;
        ctx2d.fillRect(w * 0.68, h * 0.18, w * 0.14, h * 0.14);
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.08 });

    mountSurfaceDecal('rake_crossbar_crest_front', crossbarMesh, ensoDecalMat, [0.068 * S, 0.068 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('rake_crossbar_crest_back', crossbarMesh, ensoDecalMat, [0.060 * S, 0.060 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const tineSpanZ = (L.headHalfW - 0.052 * S) * 2;
    const tineStepZ = L.tineCount > 1 ? tineSpanZ / (L.tineCount - 1) : 0;
    const tb = L.tineBaseZ * 0.5;
    const tineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-tb, -0.022 * S],
        [tb, -0.022 * S],
        [tb * 0.72, L.tineLen * 0.58],
        [tb * 0.28, L.tineLen],
        [-tb * 0.28, L.tineLen],
        [-tb * 0.72, L.tineLen * 0.58]
    ], L.tineThickX, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const tineCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tineThickX * 1.24, 0.024 * S, L.tineBaseZ * 1.26, 0.006 * S, 2, 2.4), 0.12);

    for (let i = 0; i < L.tineCount; i++) {
        const tz = -tineSpanZ * 0.5 + i * tineStepZ;
        const tine = makeMesh(`rake_tine_${i + 1}`, tineGeo, matWood);
        tine.position.set(0, L.headTopY + 0.002 * S, tz);
        tine.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(tine);

        const collar = makeMesh(`rake_tine_collar_${i + 1}`, tineCollarGeo, matDarkWood);
        collar.position.set(0, L.headTopY + 0.010 * S, tz);
        animGroup.add(collar);
    }
    tineGeo.dispose();
    tineCollarGeo.dispose();

    const coreY = L.braceBaseY + (L.headBaseY - L.braceBaseY) * 0.48;
    const coreRingGeo = new THREE.TorusGeometry(L.rGem * 1.38, 0.0065 * S, 8, 18);
    const coreFrame = makeMesh('rake_jade_frame', coreRingGeo, matMetal);
    coreFrame.position.set(0, coreY, 0);
    coreFrame.rotation.y = Math.PI * 0.5;
    animGroup.add(coreFrame);
    coreRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const jadeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), 0.15);
    corePivot.add(makeMesh('rake_jade_charm', jadeGeo, matJade, false));
    jadeGeo.dispose();

    if (hasShrineTassel) {
        const pommelRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('rake_pommel_ring', pommelRingGeo, matMetal);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        pommelRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.018 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('rake_shrine_tassel', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.009 * S], [0.012 * S, -0.142 * S, -0.014 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_rake_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_rake_head',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.headCenterY + L.tineLen * 0.42, 0],
        halfExtents: [L.headThickX * 0.65, (L.headH + L.tineLen) * 0.52, L.headHalfW + 0.012 * S],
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