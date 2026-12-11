// Asset: wooden_katana | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi dojo bokken with curved wooden blade, mokko-gata tsuba, silk tsuka-ito wrap & skinned tassel.

export const meta = {
    id: 'wooden_katana',
    name: 'Wooden Katana',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'training_weapon'],
    sceneTags: ['weapon', 'sword', 'katana', 'bokken', 'wooden', 'feudal_japan', 'samurai', 'dojo', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'red_oak', options: ['red_oak', 'white_oak', 'ebony_lacquer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.84, min: 0.64, max: 1.04, step: 0.08 },
        tsubaWidth: { type: 'number', group: 'proportion', default: 0.17, min: 0.13, max: 0.23, step: 0.02 },
        hasCordTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Dojo Red Oak Bokken', values: { woodFinish: 'red_oak', accentColor: '', bladeLength: 0.84, tsubaWidth: 0.17, hasCordTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wakizashi Bokken', values: { woodFinish: 'white_oak', accentColor: '', bladeLength: 0.64, tsubaWidth: 0.13, hasCordTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Odachi Bokken', values: { woodFinish: 'ebony_lacquer', accentColor: '#D4A24C', bladeLength: 1.04, tsubaWidth: 0.23, hasCordTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Spirit-Sealed Bokken', values: { woodFinish: 'ebony_lacquer', accentColor: '#00E5FF', bladeLength: 0.88, tsubaWidth: 0.18, hasCordTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Suburito', values: { woodFinish: 'red_oak', accentColor: '#C93B4B', bladeLength: 0.76, tsubaWidth: 0.21, hasCordTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dojo_weapon_rack', 'samurai_training_dummy', 'bamboo_shinai_sword', 'feudal_dojo_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['red_oak', 'white_oak', 'ebony_lacquer'], 'red_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.64, 1.04, 0.84);
    const tsubaWidth = clamp(options.tsubaWidth, 0.13, 0.23, 0.17);
    const hasCordTassel = options.hasCordTassel !== undefined ? Boolean(options.hasCordTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, bladeLength, tsubaWidth, hasCordTassel, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        red_oak: { wood: '#9C6B3F', edge: '#C89B68', dark: '#5A381F', cord: '#2C466B', brass: '#D4A24C', glow: '#FF9E2C' },
        white_oak: { wood: '#C5A070', edge: '#E4CCA2', dark: '#7A5836', cord: '#8E2E3A', brass: '#CFA052', glow: '#F2C14E' },
        ebony_lacquer: { wood: '#3E3532', edge: '#6B5A4E', dark: '#241F21', cord: '#C93B4B', brass: '#D9A84E', glow: '#00E5FF' }
    };
    const pal = PALETTES[woodFinish] || PALETTES.red_oak;
    const cordHex = resolveHex(accentColor, pal.cord);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.024 * S,
        tsubaW: tsubaWidth * S,
        tsubaThick: 0.024 * S,
        habakiH: 0.056 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.088 * S,
        bladeThickX: 0.044 * S,
        sori: 0.068 * S,
        rSealDisc: 0.026 * S,
        rPin: 0.007 * S,
        rRing: 0.020 * S,
        rBead: 0.015 * S
    });

    const matWood = makeMat('mat_bokken_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matEdge = makeMat('mat_bokken_edge', 'wood_natural', { color: pal.edge, roughness: 0.62, metalness: 0.02, microKind: 'wood' });
    const matDark = makeMat('mat_bokken_dark', 'secondary_trim', { color: pal.dark, roughness: 0.74, metalness: 0.04, microKind: 'wood' });
    const matCord = makeMat('mat_bokken_cord', 'cloth_accent', { color: cordHex, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_bokken_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matSpirit = makeMat('mat_bokken_spirit', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.red_oak;
        const cHex = rHex(applied.accentColor, p.cord);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bokken_wood) matByName.mat_bokken_wood.color.set(p.wood);
        if (matByName.mat_bokken_edge) matByName.mat_bokken_edge.color.set(p.edge);
        if (matByName.mat_bokken_dark) matByName.mat_bokken_dark.color.set(p.dark);
        if (matByName.mat_bokken_cord) matByName.mat_bokken_cord.color.set(cHex);
        if (matByName.mat_bokken_brass) matByName.mat_bokken_brass.color.set(p.brass);
        if (matByName.mat_bokken_spirit) {
            matByName.mat_bokken_spirit.color.set(gHex);
            setDayEmissive(matByName.mat_bokken_spirit, gHex, 0.14);
            setNightEmissive(matByName.mat_bokken_spirit, gHex, 1.40);
        }
    });

    const gripRes = buildSculptedWeaponGrip({ grip: matCord, metal: matDark, gem: matBrass }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'katana_tsuka'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const menukiGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    for (const [idx, sx] of [-1, 1].entries()) {
        const panelGeo = makeRoundedBox(0.012 * S, L.gripLen * 0.64, L.rGrip * 1.16, 0.004 * S, 2, 2.4);
        const panel = makeMesh(`tsuka_core_strip_${idx === 0 ? 'r' : 'l'}`, panelGeo, matEdge);
        panel.position.set(sx * (L.rGrip * 0.88), -0.008 * S, 0);
        animGroup.add(panel);
        panelGeo.dispose();

        const menuki = makeMesh(`tsuka_menuki_${idx === 0 ? 'r' : 'l'}`, menukiGeo, matBrass);
        menuki.scale.set(0.55, 1.45, 0.95);
        menuki.position.set(sx * (L.rGrip * 1.14), idx === 0 ? -0.025 * S : 0.028 * S, 0);
        animGroup.add(menuki);
    }
    menukiGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, -L.rGrip * 1.38], [L.rPin, -L.rGrip * 1.38], [L.rPin, L.rGrip * 1.38], [0, L.rGrip * 1.38]
    ], 10);
    const mekugiPin = makeMesh('tsuka_mekugi_pin', pinGeo, matEdge);
    mekugiPin.rotation.z = -Math.PI * 0.5;
    mekugiPin.position.set(0, gripRes.topY - 0.036 * S, 0);
    animGroup.add(mekugiPin);
    pinGeo.dispose();

    const fuchiGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rGrip * 1.24, -0.018 * S], [L.rGrip * 1.38, -0.006 * S],
        [L.rGrip * 1.40, 0.014 * S], [L.rGrip * 1.22, 0.020 * S], [0, 0.020 * S]
    ], 16, [0.92, 1.0, 1.24]));
    const fuchi = markNamedPart(makeMesh('katana_fuchi_collar', fuchiGeo, matBrass));
    fuchi.position.set(0, gripRes.topY + 0.008 * S, 0);
    animGroup.add(fuchi);
    fuchiGeo.dispose();

    const guardY = gripRes.topY + 0.044 * S;

    const seppaPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        seppaPts.push([Math.cos(a) * L.tsubaW * 0.28, Math.sin(a) * L.tsubaW * 0.36]);
    }
    const seppaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(seppaPts, 0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 2 }));
    const seppaLower = makeMesh('katana_seppa_lower', seppaGeo, matBrass);
    seppaLower.position.set(0, guardY - L.tsubaThick * 0.5 - 0.007 * S, 0);
    animGroup.add(seppaLower);
    const seppaUpper = makeMesh('katana_seppa_upper', seppaGeo, matBrass);
    seppaUpper.position.set(0, guardY + L.tsubaThick * 0.5 + 0.007 * S, 0);
    animGroup.add(seppaUpper);
    seppaGeo.dispose();

    const tsubaPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const lobe = 1.0 + 0.13 * Math.cos(4 * a + Math.PI * 0.25);
        tsubaPts.push([
            Math.cos(a) * (L.tsubaW * 0.45) * lobe,
            Math.sin(a) * (L.tsubaW * 0.54) * lobe
        ]);
    }
    const tsubaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tsubaPts, L.tsubaThick, 0.007 * S, {
        axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const tsubaMesh = markNamedPart(makeMesh('katana_tsuba_guard', tsubaGeo, matDark));
    tsubaMesh.position.set(0, guardY, 0);
    animGroup.add(tsubaMesh);
    tsubaGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const stud = makeMesh(`tsuba_lobe_stud_${i}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.tsubaW * 0.36, guardY + L.tsubaThick * 0.50, Math.sin(a) * L.tsubaW * 0.43);
        animGroup.add(stud);
    }
    studGeo.dispose();

    for (const [idx, sx] of [-1, 1].entries()) {
        const plugGeo = makeRoundedBox(0.018 * S, L.tsubaThick + 0.008 * S, 0.044 * S, 0.005 * S, 2, 2.4);
        const plug = makeMesh(`tsuba_hitsu_inlay_${idx === 0 ? 'r' : 'l'}`, plugGeo, matBrass);
        plug.position.set(sx * L.tsubaW * 0.28, guardY, 0);
        animGroup.add(plug);
        plugGeo.dispose();
    }

    const habakiY = guardY + L.tsubaThick * 0.5 + 0.012 * S + L.habakiH * 0.5;
    const habakiGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeThickX * 1.24, L.habakiH, L.bladeWBase * 1.18, 0.010 * S, {
        segments: 2, smoothness: 2.5, taper: 0.88, taperAnchor: 'bottom'
    }));
    const habakiMesh = markNamedPart(makeMesh('katana_habaki_collar', habakiGeo, matBrass));
    habakiMesh.position.set(0, habakiY, 0);
    animGroup.add(habakiMesh);
    habakiGeo.dispose();

    const habakiBandGeo = makeRoundedBox(L.bladeThickX * 1.34, 0.014 * S, L.bladeWBase * 1.26, 0.004 * S, 2, 2.5);
    const habakiBand = makeMesh('katana_habaki_band', habakiBandGeo, matDark);
    habakiBand.position.set(0, habakiY - L.habakiH * 0.32, 0);
    animGroup.add(habakiBand);
    habakiBandGeo.dispose();

    const sealDiscGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rSealDisc, -0.006 * S], [L.rSealDisc * 1.04, 0.004 * S],
        [L.rSealDisc * 0.94, 0.008 * S], [0, 0.008 * S]
    ], 16);
    const sealDisc = markNamedPart(makeMesh('katana_dojo_seal_disc', sealDiscGeo, matDark));
    sealDisc.rotation.z = -Math.PI * 0.5;
    sealDisc.position.set(L.bladeThickX * 0.62, habakiY + 0.002 * S, 0);
    animGroup.add(sealDisc);
    sealDiscGeo.dispose();

    const dojoCrestMat = makeCanvasDecal('mat_dojo_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5 + Math.cos(ang) * w * 0.16, h * 0.5 + Math.sin(ang) * h * 0.16, w * 0.10, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25, clipCircle: true });
    mountSurfaceDecal('katana_dojo_crest_decal', sealDisc, dojoCrestMat, [L.rSealDisc * 1.72, L.rSealDisc * 1.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY, L.tsubaW * 0.49], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const spiritGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    corePivot.add(makeMesh('katana_spirit_bead', spiritGeo, matSpirit, false));
    spiritGeo.dispose();

    const bladeStartY = habakiY + L.habakiH * 0.36;
    const hwBase = L.bladeWBase * 0.5;
    const evalCurveZ = (t) => -L.sori * t * t;

    const bladePts = [
        [evalCurveZ(0.00) + hwBase * 1.00, 0.00],
        [evalCurveZ(0.22) + hwBase * 0.96, L.bladeLen * 0.22],
        [evalCurveZ(0.46) + hwBase * 0.92, L.bladeLen * 0.46],
        [evalCurveZ(0.70) + hwBase * 0.87, L.bladeLen * 0.70],
        [evalCurveZ(0.86) + hwBase * 0.76, L.bladeLen * 0.86],
        [evalCurveZ(0.95) + hwBase * 0.38, L.bladeLen * 0.95],
        [evalCurveZ(1.00) - hwBase * 0.38, L.bladeLen],
        [evalCurveZ(0.84) - hwBase * 0.78, L.bladeLen * 0.84],
        [evalCurveZ(0.56) - hwBase * 0.86, L.bladeLen * 0.56],
        [evalCurveZ(0.26) - hwBase * 0.94, L.bladeLen * 0.26],
        [evalCurveZ(0.00) - hwBase * 1.00, 0.00]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.009 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }), 0.15);
    const bladeMesh = markNamedPart(makeMesh('katana_blade_core', bladeGeo, matWood));
    bladeMesh.position.set(0, bladeStartY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const edgePts = [
        [evalCurveZ(0.02) + hwBase * 1.10, L.bladeLen * 0.02],
        [evalCurveZ(0.26) + hwBase * 1.07, L.bladeLen * 0.26],
        [evalCurveZ(0.52) + hwBase * 1.03, L.bladeLen * 0.52],
        [evalCurveZ(0.76) + hwBase * 0.97, L.bladeLen * 0.76],
        [evalCurveZ(0.89) + hwBase * 0.80, L.bladeLen * 0.89],
        [evalCurveZ(0.97) + hwBase * 0.32, L.bladeLen * 0.97],
        [evalCurveZ(0.98) - hwBase * 0.22, L.bladeLen * 0.985],
        [evalCurveZ(0.84) + hwBase * 0.18, L.bladeLen * 0.84],
        [evalCurveZ(0.52) + hwBase * 0.24, L.bladeLen * 0.52],
        [evalCurveZ(0.22) + hwBase * 0.26, L.bladeLen * 0.22],
        [evalCurveZ(0.02) + hwBase * 0.26, L.bladeLen * 0.02]
    ];
    const edgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(edgePts, L.bladeThickX * 0.62, 0.006 * S, {
        axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2
    }), 0.12);
    const edgeMesh = markNamedPart(makeMesh('katana_blade_ha_edge', edgeGeo, matEdge));
    edgeMesh.position.set(0, bladeStartY, 0);
    animGroup.add(edgeMesh);
    edgeGeo.dispose();

    const spinePts = [
        [evalCurveZ(0.00) - hwBase * 0.46, 0.00],
        [evalCurveZ(0.40) - hwBase * 0.42, L.bladeLen * 0.40],
        [evalCurveZ(0.78) - hwBase * 0.38, L.bladeLen * 0.78],
        [evalCurveZ(0.96) - hwBase * 0.44, L.bladeLen * 0.96],
        [evalCurveZ(0.80) - hwBase * 0.94, L.bladeLen * 0.80],
        [evalCurveZ(0.42) - hwBase * 1.02, L.bladeLen * 0.42],
        [evalCurveZ(0.00) - hwBase * 1.08, 0.00]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, L.bladeThickX * 0.74, 0.005 * S, {
        axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    const spineMesh = markNamedPart(makeMesh('katana_blade_mune_spine', spineGeo, matDark));
    spineMesh.position.set(0, bladeStartY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    for (const [idx, sx] of [-1, 1].entries()) {
        const bohiPts = [];
        for (let k = 0; k <= 6; k++) {
            const t = 0.07 + (k / 6) * 0.72;
            bohiPts.push([sx * (L.bladeThickX * 0.50), bladeStartY + L.bladeLen * t, evalCurveZ(t) - hwBase * 0.24]);
        }
        const bohiGeo = makeTaperedTube(bohiPts, [0.008 * S, 0.010 * S, 0.010 * S, 0.009 * S, 0.008 * S, 0.006 * S, 0.003 * S], 14, 6, {
            profile: 'd_trim', normalHint: [sx, 0, 0]
        });
        animGroup.add(makeMesh(`katana_bohi_fuller_${idx === 0 ? 'r' : 'l'}`, bohiGeo, matDark));
        bohiGeo.dispose();
    }

    for (const [idx, frac] of [0.06, 0.13].entries()) {
        const strapGeo = makeRoundedBox(L.bladeThickX * 1.18, 0.016 * S, L.bladeWBase * 1.10, 0.004 * S, 2, 2.5);
        const strap = makeMesh(`katana_dojo_wrap_${idx + 1}`, strapGeo, idx === 0 ? matCord : matBrass);
        strap.position.set(0, bladeStartY + L.bladeLen * frac, evalCurveZ(frac));
        animGroup.add(strap);
        strapGeo.dispose();
    }

    if (hasCordTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('katana_pommel_ring', ringGeo, matBrass);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const beadGeo = makeLatheProfile([
            [0, -L.rBead], [L.rBead * 0.82, -L.rBead * 0.75], [L.rBead, 0],
            [L.rBead * 0.82, L.rBead * 0.75], [0, L.rBead]
        ], 12);
        const ojimeBead = makeMesh('katana_ojime_bead', beadGeo, matWood);
        ojimeBead.position.set(0, gripRes.pommelBottomY - 0.032 * S, 0);
        animGroup.add(ojimeBead);
        beadGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.038 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('katana_silk_tassel', [
            [0, 0, 0], [0.007 * S, -0.065 * S, -0.010 * S], [0.012 * S, -0.135 * S, -0.016 * S]
        ], [0.014 * S, 0.022 * S, 0.008 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeStartY + L.bladeLen, evalCurveZ(1.0) - hwBase * 0.38], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}