// Asset: fretted_lute | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (locked)
// Renaissance pear-ribbed fretted lute with carved rosette, angled pegbox, 6 string courses & bardic ribbon.

export const meta = {
    id: 'fretted_lute',
    name: 'Fretted Lute',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['instrument', 'lute', 'bard', 'medieval', 'fantasy', 'music', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'royal_maple', options: ['royal_maple', 'ebony_rosewood', 'elven_pearwood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.42, step: 0.02 },
        neckLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.42, step: 0.04 },
        hasPegboxRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Bard Lute', values: { woodFinish: 'royal_maple', accentColor: '', bodyWidth: 0.34, neckLength: 0.34, hasPegboxRibbon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Mandore', values: { woodFinish: 'elven_pearwood', accentColor: '', bodyWidth: 0.28, neckLength: 0.26, hasPegboxRibbon: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Archlute Masterpiece', values: { woodFinish: 'royal_maple', accentColor: '', bodyWidth: 0.42, neckLength: 0.42, hasPegboxRibbon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Bardic Lute', values: { woodFinish: 'ebony_rosewood', accentColor: '#00E5FF', bodyWidth: 0.36, neckLength: 0.36, hasPegboxRibbon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Court Bass Lute', values: { woodFinish: 'ebony_rosewood', accentColor: '#FF9E2C', bodyWidth: 0.40, neckLength: 0.28, hasPegboxRibbon: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bard_music_stand', 'wooden_harp_lyre', 'medieval_tavern_stool', 'leather_sheet_music_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFaceted,
        makeSkinnedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['royal_maple', 'ebony_rosewood', 'elven_pearwood'], 'royal_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyWidth = clamp(options.bodyWidth, 0.28, 0.42, 0.34);
    const neckLength = clamp(options.neckLength, 0.26, 0.42, 0.34);
    const hasPegboxRibbon = options.hasPegboxRibbon !== undefined ? Boolean(options.hasPegboxRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, bodyWidth, neckLength, hasPegboxRibbon, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        royal_maple: {
            spruce: '#E6C896', maple: '#B9783E', darkWood: '#5A341C', ebony: '#2B221E',
            brass: '#D4A24C', ivory: '#F5EEDC', ribbon: '#C93B4B', glow: '#FF9E2C'
        },
        ebony_rosewood: {
            spruce: '#D7B280', maple: '#7A4226', darkWood: '#38221A', ebony: '#221D22',
            brass: '#D8AE58', ivory: '#EFE7D6', ribbon: '#4F3A82', glow: '#A371F7'
        },
        elven_pearwood: {
            spruce: '#EFE0B8', maple: '#C9965C', darkWood: '#6E4A2A', ebony: '#3A2C22',
            brass: '#DFB864', ivory: '#FAF4E6', ribbon: '#3B8C5A', glow: '#4DE8B8'
        }
    };
    const pal = PALETTES[woodFinish] || PALETTES.royal_maple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyW = bodyWidth * S;
    const bodyLen = bodyW * 1.32;
    const neckLen = neckLength * S;
    const neckJoinY = -neckLen * 0.42;
    const nutY = neckLen * 0.58;
    const bodyBotY = neckJoinY - bodyLen;

    const L = strictLayout({
        S,
        bodyW,
        bodyLen,
        bowlDepth: bodyW * 0.46,
        topThick: 0.016 * S,
        boardZ: 0.014 * S,
        neckLen,
        neckJoinY,
        nutY,
        bodyBotY,
        bodyCenterY: (neckJoinY + bodyBotY) * 0.5,
        neckWBase: 0.072 * S,
        neckWTop: 0.050 * S,
        neckDepth: 0.032 * S,
        rosetteY: bodyBotY + bodyLen * 0.56,
        rRosette: bodyW * 0.205,
        bridgeY: bodyBotY + bodyLen * 0.23,
        pegboxLen: 0.168 * S,
        pegboxAngleX: -1.06,
        hasPegboxRibbon: hasPegboxRibbon ? 1 : 0
    });

    const matSpruce = makeMat('mat_lute_spruce', 'wood_natural', { color: pal.spruce, roughness: 0.68, metalness: 0.03, microKind: 'wood' });
    const matMaple = makeMat('mat_lute_maple', 'primary_surface', { color: pal.maple, roughness: 0.66, metalness: 0.04, microKind: 'wood' });
    const matDarkWood = makeMat('mat_lute_darkwood', 'secondary_trim', { color: pal.darkWood, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matEbony = makeMat('mat_lute_ebony', 'secondary_trim', { color: pal.ebony, roughness: 0.58, metalness: 0.05, microKind: 'wood' });
    const matBrass = makeMat('mat_lute_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matString = makeMat('mat_lute_string', 'metal_hardware', { color: '#E8CC84', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90 });
    const matIvory = makeMat('mat_lute_ivory', 'stone_mineral', { color: pal.ivory, roughness: 0.42, metalness: 0.02 });
    const matRibbon = makeMat('mat_lute_ribbon', 'cloth_accent', { color: pal.ribbon, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_lute_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.royal_maple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lute_spruce) matByName.mat_lute_spruce.color.set(p.spruce);
        if (matByName.mat_lute_maple) matByName.mat_lute_maple.color.set(p.maple);
        if (matByName.mat_lute_darkwood) matByName.mat_lute_darkwood.color.set(p.darkWood);
        if (matByName.mat_lute_ebony) matByName.mat_lute_ebony.color.set(p.ebony);
        if (matByName.mat_lute_brass) matByName.mat_lute_brass.color.set(p.brass);
        if (matByName.mat_lute_ivory) matByName.mat_lute_ivory.color.set(p.ivory);
        if (matByName.mat_lute_ribbon) matByName.mat_lute_ribbon.color.set(p.ribbon);
        if (matByName.mat_lute_gem) {
            matByName.mat_lute_gem.color.set(g);
            setDayEmissive(matByName.mat_lute_gem, g, 0.30);
            setNightEmissive(matByName.mat_lute_gem, g, 1.40);
        }
    });

    const evalBodyHalfW = (u) => {
        const t = Math.max(0, Math.min(1, u));
        if (t <= 0.38) {
            const k = t / 0.38;
            return L.bodyW * 0.5 * Math.pow(Math.sin(k * Math.PI * 0.5), 0.78);
        }
        const k = (t - 0.38) / 0.62;
        const neckHalf = L.neckWBase * 0.52;
        return neckHalf + (L.bodyW * 0.5 - neckHalf) * Math.pow(Math.cos(k * Math.PI * 0.5), 1.25);
    };

    const evalBowlDepth = (u) => {
        const t = Math.max(0, Math.min(1, u));
        return L.bowlDepth * Math.pow(Math.sin(Math.PI * t), 0.70);
    };

    const contourHalfPts = [];
    const nSeg = 14;
    for (let i = 0; i <= nSeg; i++) {
        const u = i / nSeg;
        const y = L.bodyBotY + u * L.bodyLen;
        const hw = Math.max(0.004 * S, evalBodyHalfW(u));
        contourHalfPts.push([hw, y]);
    }
    const pearPts = [];
    for (let i = 0; i <= nSeg; i++) pearPts.push(contourHalfPts[i]);
    for (let i = nSeg - 1; i >= 1; i--) pearPts.push([-contourHalfPts[i][0], contourHalfPts[i][1]]);

    const soundboardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pearPts, L.topThick, 0.004 * S, {
        axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.08);
    const soundboard = markNamedPart(makeMesh('lute_soundboard', soundboardGeo, matSpruce));
    soundboard.position.set(0, 0, L.boardZ);
    animGroup.add(soundboard);
    soundboardGeo.dispose();

    const rimPts = pearPts.map(([px, py]) => [px * 1.036, L.bodyCenterY + (py - L.bodyCenterY) * 1.022]);
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimPts, L.topThick * 0.95, 0.004 * S, {
        axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }), 0.10);
    const bindingRim = markNamedPart(makeMesh('lute_binding_rim', rimGeo, matDarkWood));
    bindingRim.position.set(0, 0, L.boardZ - 0.008 * S);
    animGroup.add(bindingRim);
    rimGeo.dispose();

    const bowlPath = [];
    const bowlStations = [];
    const bowlSteps = 12;
    const archSegs = 12;
    for (let i = 0; i <= bowlSteps; i++) {
        const u = 0.015 + (i / bowlSteps) * 0.97;
        const y = L.bodyBotY + u * L.bodyLen;
        const hw = Math.max(0.008 * S, evalBodyHalfW(u) * 0.985);
        const dp = Math.max(0.010 * S, evalBowlDepth(u));
        bowlPath.push([0, y, L.boardZ - 0.005 * S]);
        const prof = [];
        for (let a = 0; a <= archSegs; a++) {
            const ang = (a / archSegs) * Math.PI;
            prof.push([hw * Math.cos(ang), dp * Math.sin(ang)]);
        }
        prof.push([-hw * 0.5, 0], [0, 0], [hw * 0.5, 0]);
        bowlStations.push({ t: i / bowlSteps, profile: prof, scaleX: 1, scaleY: 1 });
    }
    const bowlGeo = makeLoftSurface(bowlPath, bowlStations, {
        tubularSeg: 18, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, -1], smoothCapNormals: true
    });
    const bowlMesh = markNamedPart(makeMesh('lute_ribbed_bowl', bowlGeo, matMaple));
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const ribCount = 7;
    for (let r = 0; r < ribCount; r++) {
        const phi = ((r + 0.5) / ribCount - 0.5) * Math.PI * 0.86;
        const ribPts = [];
        const ribRadii = [];
        for (let i = 0; i <= 10; i++) {
            const u = 0.03 + (i / 10) * 0.94;
            const y = L.bodyBotY + u * L.bodyLen;
            const hw = evalBodyHalfW(u) * 0.99;
            const dp = evalBowlDepth(u);
            const rx = hw * Math.sin(phi);
            const rz = L.boardZ - 0.005 * S - dp * Math.cos(phi) - 0.0015 * S;
            ribPts.push([rx, y, rz]);
            ribRadii.push((0.0055 + 0.0045 * Math.sin(Math.PI * u)) * S);
        }
        const ribGeo = makeTaperedTube(ribPts, ribRadii, 12, 6, { profile: 'd_trim', aspect: 0.45, normalHint: [Math.sin(phi), 0, -Math.cos(phi)] });
        const ribMat = r % 2 === 0 ? matDarkWood : matBrass;
        animGroup.add(makeMesh(`lute_bowl_rib_${r + 1}`, ribGeo, ribMat));
        ribGeo.dispose();
    }

    const tailClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.044 * S, 0.008 * S, 2, 2.4));
    const tailClasp = markNamedPart(makeMesh('lute_tail_clasp', tailClaspGeo, matDarkWood));
    tailClasp.position.set(0, L.bodyBotY + 0.006 * S, L.boardZ - 0.022 * S);
    animGroup.add(tailClasp);
    tailClaspGeo.dispose();

    const endPinGeo = makeLatheProfile([
        [0, 0], [0.008 * S, 0], [0.007 * S, 0.010 * S],
        [0.013 * S, 0.016 * S], [0.011 * S, 0.024 * S], [0, 0.026 * S]
    ], 12);
    const endPin = markNamedPart(makeMesh('lute_end_pin', endPinGeo, matBrass));
    endPin.rotation.x = Math.PI;
    endPin.position.set(0, L.bodyBotY + 0.002 * S, L.boardZ - 0.022 * S);
    animGroup.add(endPin);
    endPinGeo.dispose();

    const rosetteWellGeo = makeLatheProfile([
        [0, 0], [L.rRosette * 1.02, 0], [L.rRosette * 1.02, 0.007 * S],
        [L.rRosette * 0.94, 0.007 * S], [0, 0.007 * S]
    ], 24);
    rosetteWellGeo.rotateX(Math.PI * 0.5);
    const rosetteWell = markNamedPart(makeMesh('lute_rosette_base', rosetteWellGeo, matEbony));
    rosetteWell.position.set(0, L.rosetteY, L.boardZ + L.topThick * 0.5 - 0.001 * S);
    animGroup.add(rosetteWell);
    rosetteWellGeo.dispose();

    const rosetteBezelGeo = new THREE.TorusGeometry(L.rRosette * 1.02, 0.0075 * S, 8, 24);
    const rosetteBezel = markNamedPart(makeMesh('lute_rosette_bezel', rosetteBezelGeo, matBrass));
    rosetteBezel.position.set(0, L.rosetteY, L.boardZ + L.topThick * 0.5 + 0.004 * S);
    animGroup.add(rosetteBezel);
    rosetteBezelGeo.dispose();

    const rosetteDecalMat = makeCanvasDecal('mat_lute_rosette_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.48;
        ctx2d.fillStyle = '#19120E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.spruce;
        ctx2d.lineWidth = w * 0.028;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOut * 0.88, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = w * 0.018;
        for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            const ang2 = ((k + 5) / 12) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * rOut * 0.84, cy + Math.sin(ang) * rOut * 0.84);
            ctx2d.lineTo(cx + Math.cos(ang2) * rOut * 0.84, cy + Math.sin(ang2) * rOut * 0.84);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = pal.ivory;
        ctx2d.lineWidth = w * 0.016;
        for (let k = 0; k < 6; k++) {
            const ang = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * rOut * 0.42, cy + Math.sin(ang) * rOut * 0.42, rOut * 0.24, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.darkWood;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOut * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.56, metalness: 0.16 });
    mountSurfaceDecal('lute_rosette_decal', rosetteWell, rosetteDecalMat, [L.rRosette * 1.82, L.rRosette * 1.82], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.rosetteY, L.boardZ + L.topThick * 0.5 + 0.012 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    gemGeo.scale(1.0, 1.0, 0.55);
    corePivot.add(makeMesh('lute_resonance_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const brW = L.bodyW * 0.44;
    const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-brW * 0.5, -0.012 * S], [brW * 0.5, -0.012 * S],
        [brW * 0.62, 0.004 * S], [brW * 0.48, 0.015 * S],
        [brW * 0.30, 0.008 * S], [brW * 0.28, 0.014 * S],
        [-brW * 0.28, 0.014 * S], [-brW * 0.30, 0.008 * S],
        [-brW * 0.48, 0.015 * S], [-brW * 0.62, 0.004 * S]
    ], 0.018 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    const bridgeMesh = markNamedPart(makeMesh('lute_bridge', bridgeGeo, matDarkWood));
    bridgeMesh.position.set(0, L.bridgeY, L.boardZ + L.topThick * 0.5 + 0.006 * S);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const saddleGeo = makeRoundedBox(brW * 0.58, 0.007 * S, 0.010 * S, 0.002 * S, 2, 2.2);
    const saddle = markNamedPart(makeMesh('lute_bridge_saddle', saddleGeo, matIvory));
    saddle.position.set(0, L.bridgeY + 0.003 * S, L.boardZ + L.topThick * 0.5 + 0.016 * S);
    animGroup.add(saddle);
    saddleGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(0.0038 * S, 6, 5);
    for (let c = 0; c < 6; c++) {
        const px = ((c / 5) - 0.5) * brW * 0.48;
        const pin = makeMesh(`lute_bridge_pin_${c + 1}`, pinGeo, matBrass);
        pin.position.set(px, L.bridgeY - 0.005 * S, L.boardZ + L.topThick * 0.5 + 0.015 * S);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    const neckPath = [];
    const neckStations = [];
    for (let i = 0; i <= 6; i++) {
        const u = i / 6;
        const y = (L.neckJoinY - 0.018 * S) + u * (L.neckLen + 0.024 * S);
        const hw = (L.neckWBase + (L.neckWTop - L.neckWBase) * u) * 0.5;
        const dp = L.neckDepth * (1.06 - 0.14 * u);
        neckPath.push([0, y, L.boardZ + 0.002 * S]);
        const prof = [];
        for (let a = 0; a <= 8; a++) {
            const ang = (a / 8) * Math.PI;
            prof.push([hw * Math.cos(ang), dp * Math.sin(ang)]);
        }
        prof.push([-hw * 0.4, 0], [hw * 0.4, 0]);
        neckStations.push({ t: u, profile: prof, scaleX: 1, scaleY: 1 });
    }
    const neckGeo = makeLoftSurface(neckPath, neckStations, {
        tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, -1], smoothCapNormals: true
    });
    const neckMesh = markNamedPart(makeMesh('lute_neck_shaft', neckGeo, matMaple));
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.neckWBase * 0.88, 0.058 * S, L.neckDepth * 1.45, 0.012 * S, 2, 2.3, 0.82));
    const heelMesh = markNamedPart(makeMesh('lute_neck_heel', heelGeo, matDarkWood));
    heelMesh.position.set(0, L.neckJoinY - 0.012 * S, L.boardZ - L.neckDepth * 0.72);
    animGroup.add(heelMesh);
    heelGeo.dispose();

    const fbY0 = L.neckJoinY - 0.016 * S;
    const fbY1 = L.nutY + 0.002 * S;
    const fbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-L.neckWBase * 0.48, fbY0], [L.neckWBase * 0.48, fbY0],
        [L.neckWTop * 0.48, fbY1], [-L.neckWTop * 0.48, fbY1]
    ], 0.012 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.08);
    const fingerboard = markNamedPart(makeMesh('lute_fingerboard', fbGeo, matEbony));
    fingerboard.position.set(0, 0, L.boardZ + L.topThick * 0.5 + 0.004 * S);
    animGroup.add(fingerboard);
    fbGeo.dispose();

    const fbFrontZ = L.boardZ + L.topThick * 0.5 + 0.010 * S;
    const fretCount = 8;
    for (let f = 1; f <= fretCount; f++) {
        const frac = 1.0 - Math.pow(0.895, f);
        const fy = L.nutY - frac * (L.neckLen * 0.94);
        const uNeck = (fy - fbY0) / (fbY1 - fbY0);
        const fw = (L.neckWBase + (L.neckWTop - L.neckWBase) * uNeck) * 0.94;
        const fretGeo = makeRoundedBox(fw, 0.0036 * S, 0.0042 * S, 0.0012 * S, 2, 2.2);
        const fret = makeMesh(`lute_fret_${f}`, fretGeo, matBrass);
        fret.position.set(0, fy, fbFrontZ + 0.0012 * S);
        animGroup.add(fret);
        fretGeo.dispose();
    }

    const inlayGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.003 * S, 8);
    inlayGeo.rotateX(Math.PI * 0.5);
    for (const frac of [0.24, 0.52, 0.78]) {
        const iy = L.nutY - frac * (L.neckLen * 0.90);
        const dot = makeMesh(`lute_fb_inlay_${Math.round(frac * 100)}`, inlayGeo, matIvory);
        dot.position.set(0, iy, fbFrontZ + 0.0008 * S);
        animGroup.add(dot);
    }
    inlayGeo.dispose();

    const nutGeo = makeRoundedBox(L.neckWTop * 0.98, 0.009 * S, 0.012 * S, 0.0025 * S, 2, 2.2);
    const nutMesh = markNamedPart(makeMesh('lute_bone_nut', nutGeo, matIvory));
    nutMesh.position.set(0, L.nutY + 0.002 * S, fbFrontZ + 0.002 * S);
    animGroup.add(nutMesh);
    nutGeo.dispose();

    const pegboxGroup = markNamedPart(makeGroup('lute_pegbox_assembly'));
    pegboxGroup.position.set(0, L.nutY + 0.002 * S, L.boardZ);
    pegboxGroup.rotation.x = L.pegboxAngleX;
    animGroup.add(pegboxGroup);

    const pbW = L.neckWTop * 0.96;
    const pbLen = L.pegboxLen;
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, -0.008 * S], [0.016 * S, -0.008 * S],
        [0.012 * S, pbLen], [-0.010 * S, pbLen + 0.008 * S]
    ], 0.010 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.10);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`lute_pegbox_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matDarkWood);
        cheek.position.set(sx * (pbW * 0.42), 0, 0);
        pegboxGroup.add(cheek);
    }
    cheekGeo.dispose();

    const pbBackGeo = makeRoundedBox(pbW * 0.94, pbLen, 0.009 * S, 0.003 * S, 2, 2.2);
    const pbBack = makeMesh('lute_pegbox_floor', pbBackGeo, matMaple);
    pbBack.position.set(0, pbLen * 0.48, -0.010 * S);
    pegboxGroup.add(pbBack);
    pbBackGeo.dispose();

    const pbCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(pbW * 1.08, 0.024 * S, 0.032 * S, 0.007 * S, 2, 2.4));
    const pbCap = markNamedPart(makeMesh('lute_pegbox_finial', pbCapGeo, matBrass));
    pbCap.position.set(0, pbLen + 0.006 * S, 0.002 * S);
    pegboxGroup.add(pbCap);
    pbCapGeo.dispose();

    const pegGeo = makeLatheProfile([
        [0, 0], [0.004 * S, 0], [0.005 * S, 0.032 * S],
        [0.009 * S, 0.042 * S], [0.013 * S, 0.056 * S],
        [0.009 * S, 0.064 * S], [0, 0.066 * S]
    ], 10);
    const pegTipGeo = new THREE.SphereGeometry(0.0048 * S, 6, 5);
    for (let p = 0; p < 4; p++) {
        const py = (0.026 + p * 0.034) * S;
        for (const sx of [-1, 1]) {
            const peg = makeMesh(`lute_tuning_peg_${sx > 0 ? 'l' : 'r'}_${p + 1}`, pegGeo, matEbony);
            peg.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            peg.rotation.x = (rand() - 0.5) * 0.25;
            peg.position.set(sx * (pbW * 0.24), py, 0.002 * S);
            pegboxGroup.add(peg);

            const tip = makeMesh(`lute_peg_tip_${sx > 0 ? 'l' : 'r'}_${p + 1}`, pegTipGeo, matIvory);
            tip.position.set(sx * (pbW * 0.24 + 0.065 * S), py, 0.002 * S);
            pegboxGroup.add(tip);
        }
    }
    pegGeo.dispose();
    pegTipGeo.dispose();

    const pegboxDirY = Math.cos(L.pegboxAngleX);
    const pegboxDirZ = -Math.sin(L.pegboxAngleX);
    for (let c = 0; c < 6; c++) {
        const frac = (c / 5) - 0.5;
        const xBridge = frac * brW * 0.46;
        const xNut = frac * L.neckWTop * 0.72;
        const pBridge = [xBridge, L.bridgeY + 0.003 * S, L.boardZ + L.topThick * 0.5 + 0.020 * S];
        const pNut = [xNut, L.nutY + 0.002 * S, fbFrontZ + 0.0075 * S];
        makeStrutBetween(`lute_string_${c + 1}`, pBridge, pNut, 0.0017 * S, matString, {
            embed: 0.002 * S, radialSeg: 5, shadow: false, parent: animGroup
        });

        const pegIdx = c % 4;
        const pegDist = (0.026 + pegIdx * 0.034) * S;
        const pPeg = [
            xNut * 0.72,
            L.nutY + 0.002 * S + pegDist * pegboxDirY,
            L.boardZ + pegDist * pegboxDirZ
        ];
        makeStrutBetween(`lute_peg_string_${c + 1}`, pNut, pPeg, 0.0015 * S, matString, {
            embed: 0.002 * S, radialSeg: 5, shadow: false, parent: animGroup
        });
    }

    if (hasPegboxRibbon) {
        const ringY = L.bodyBotY - 0.022 * S;
        const ringZ = L.boardZ - 0.022 * S;
        const rRing = 0.015 * S;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.0042 * S, 6, 12);
        const endRing = makeMesh('lute_ribbon_ring', ringGeo, matBrass);
        endRing.position.set(0, ringY, ringZ);
        animGroup.add(endRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, ringY - rRing * 0.7, ringZ], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const beadGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        tasselPivot.add(makeMesh('lute_ribbon_bead', beadGeo, matBrass));
        beadGeo.dispose();

        const ribbon = makeSkinnedTube('lute_bard_ribbon', [
            [0, 0, 0], [0.009 * S, -0.068 * S, -0.008 * S], [0.016 * S, -0.145 * S, -0.014 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of ribbon.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.bodyCenterY + 0.04 * S, L.boardZ + 0.04 * S], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.rosetteY, L.boardZ + 0.035 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_fretted_lute_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}