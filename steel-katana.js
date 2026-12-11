// Asset: steel_katana | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// 5-Layer Hero Katana: Samegawa Tsuka + Ito Wrap, Mokko Tsuba, Habaki Crest, Curved Sori Blade, Spirit Core & Skinned Tassel

export const meta = {
    id: 'steel_katana',
    name: 'Steel Katana',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'katana', 'sword', 'samurai', 'feudal_japan', 'steel', 'melee', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'folded_steel', options: ['folded_steel', 'blackened_iron', 'ceremonial_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.90, min: 0.72, max: 1.08, step: 0.06 },
        bladeCurvature: { type: 'number', group: 'proportion', default: 0.055, min: 0.025, max: 0.090, step: 0.005 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Forged Steel Katana',
            values: { finish: 'folded_steel', accentColor: '', bladeLength: 0.90, bladeCurvature: 0.055, hasPommelTassel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wakizashi Shortblade',
            values: { finish: 'folded_steel', accentColor: '', bladeLength: 0.72, bladeCurvature: 0.035, hasPommelTassel: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Odachi Greatsword',
            values: { finish: 'ceremonial_gold', accentColor: '', bladeLength: 1.08, bladeCurvature: 0.085, hasPommelTassel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Spirit Blade',
            values: { finish: 'blackened_iron', accentColor: '#00E5FF', bladeLength: 0.96, bladeCurvature: 0.065, hasPommelTassel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Shinobi Straightblade',
            values: { finish: 'blackened_iron', accentColor: '#FF3B6B', bladeLength: 0.84, bladeCurvature: 0.025, hasPommelTassel: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['samurai_ronin_hero', 'lacquered_katana_stand', 'demon_oni_mask', 'feudal_wooden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['folded_steel', 'blackened_iron', 'ceremonial_gold'], 'folded_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.72, 1.08, 0.90);
    const bladeCurvature = clamp(options.bladeCurvature, 0.025, 0.090, 0.055);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, bladeCurvature, hasPommelTassel, nightMode, scale: S });

    const rarityMap = { folded_steel: 'rare', blackened_iron: 'epic', ceremonial_gold: 'legendary' };
    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[finish] });

    const PALETTES = {
        folded_steel: {
            blade: '#CFD9E4', spine: '#4A5360', guard: '#363C46', habaki: '#D4A24C',
            samegawa: '#EDE6D6', wrap: '#2D3A4F', tassel: '#C93B4B', glow: '#66E3FF'
        },
        blackened_iron: {
            blade: '#7B8594', spine: '#262B33', guard: '#2B303A', habaki: '#B8893E',
            samegawa: '#3B3F48', wrap: '#24272E', tassel: '#C93B4B', glow: '#00E5FF'
        },
        ceremonial_gold: {
            blade: '#DCE6F0', spine: '#505968', guard: '#D4A24C', habaki: '#E2B659',
            samegawa: '#FFF6E5', wrap: '#8C2332', tassel: '#D4A24C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[finish] || PALETTES.folded_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.28 * S,
        rGrip: 0.024 * S,
        tsubaY: 0.165 * S,
        tsubaThickY: 0.022 * S,
        rTsubaX: 0.068 * S,
        rTsubaZ: 0.084 * S,
        habakiH: 0.058 * S,
        habakiThickX: 0.036 * S,
        habakiW: 0.082 * S,
        bladeLen: bladeLength * S,
        bladeCurve: bladeCurvature * S,
        bladeWBase: 0.072 * S,
        bladeWTip: 0.052 * S,
        bladeThickX: 0.022 * S,
        rPommelRing: 0.018 * S
    });

    const matBlade = makeMat('mat_katana_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSpine = makeMat('mat_katana_spine', 'metal_hardware', {
        color: pal.spine, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGuard = makeMat('mat_katana_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86
    });
    const matHabaki = makeMat('mat_katana_habaki', 'metal_hardware', {
        color: pal.habaki, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matSamegawa = makeMat('mat_katana_samegawa', 'primary_surface', {
        color: pal.samegawa, roughness: 0.58, metalness: 0.02, microKind: 'scales'
    });
    const matWrap = makeMat('mat_katana_wrap', 'secondary_trim', {
        color: pal.wrap, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matTassel = makeMat('mat_katana_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_katana_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.folded_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_katana_blade) matByName.mat_katana_blade.color.set(p.blade);
        if (matByName.mat_katana_spine) matByName.mat_katana_spine.color.set(p.spine);
        if (matByName.mat_katana_guard) matByName.mat_katana_guard.color.set(p.guard);
        if (matByName.mat_katana_habaki) matByName.mat_katana_habaki.color.set(p.habaki);
        if (matByName.mat_katana_samegawa) matByName.mat_katana_samegawa.color.set(p.samegawa);
        if (matByName.mat_katana_wrap) matByName.mat_katana_wrap.color.set(p.wrap);
        if (matByName.mat_katana_tassel) matByName.mat_katana_tassel.color.set(p.tassel);
        if (matByName.mat_katana_glow) {
            matByName.mat_katana_glow.color.set(g);
            setDayEmissive(matByName.mat_katana_glow, g, 0.22);
            setNightEmissive(matByName.mat_katana_glow, g, 1.45);
        }
    });

    // ---- 1. Tsuka (Handle Core, Criss-Cross Ito Wrap, Fuchi, Kashira, Menuki & Mekugi) ----
    const gripBotY = -L.gripLen * 0.5;
    const gripTopY = L.gripLen * 0.5;
    const latheSeg = lodSeg(18, 12);

    const coreGeo = makeLatheProfile([
        [0, gripBotY], [L.rGrip * 0.96, gripBotY], [L.rGrip * 1.02, gripBotY + 0.04 * S],
        [L.rGrip * 0.95, 0], [L.rGrip * 1.04, gripTopY - 0.03 * S], [L.rGrip * 1.08, gripTopY], [0, gripTopY]
    ], latheSeg, [0.80, 1.0, 1.20]);
    animGroup.add(markNamedPart(makeMesh('tsuka_core', coreGeo, matSamegawa)));
    coreGeo.dispose();

    const evalGripRadius = (_y, t) => L.rGrip * (1.02 - 0.06 * Math.sin(t * Math.PI));
    const wrapGeoA = wrapRibbonOnSurface(evalGripRadius, gripBotY + 0.026 * S, gripTopY - 0.026 * S, {
        turns: 5.5, samples: lodSeg(64, 36), thickness: 0.0075 * S, width: 0.017 * S, embed: 0.002 * S, startDeg: 0, profile: 'strap'
    });
    wrapGeoA.scale(0.84, 1.0, 1.22);
    animGroup.add(markNamedPart(makeMesh('tsuka_wrap_a', wrapGeoA, matWrap)));
    wrapGeoA.dispose();

    const wrapGeoB = wrapRibbonOnSurface(evalGripRadius, gripBotY + 0.026 * S, gripTopY - 0.026 * S, {
        turns: -5.5, samples: lodSeg(64, 36), thickness: 0.0075 * S, width: 0.017 * S, embed: 0.002 * S, startDeg: 180, profile: 'strap'
    });
    wrapGeoB.scale(0.85, 1.0, 1.23);
    animGroup.add(markNamedPart(makeMesh('tsuka_wrap_b', wrapGeoB, matWrap)));
    wrapGeoB.dispose();

    const fuchiGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, gripTopY - 0.024 * S], [L.rGrip * 1.18, gripTopY - 0.024 * S],
        [L.rGrip * 1.26, gripTopY - 0.012 * S], [L.rGrip * 1.28, gripTopY + 0.014 * S],
        [L.rGrip * 1.16, gripTopY + 0.020 * S], [0, gripTopY + 0.020 * S]
    ], latheSeg, [0.88, 1.0, 1.26]), 0.12);
    animGroup.add(markNamedPart(makeMesh('tsuka_fuchi', fuchiGeo, matHabaki)));
    fuchiGeo.dispose();

    const kashiraBotY = gripBotY - 0.036 * S;
    const kashiraGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, kashiraBotY], [L.rGrip * 0.65, kashiraBotY + 0.005 * S],
        [L.rGrip * 1.16, kashiraBotY + 0.018 * S], [L.rGrip * 1.22, gripBotY + 0.008 * S],
        [L.rGrip * 1.14, gripBotY + 0.024 * S], [0, gripBotY + 0.024 * S]
    ], latheSeg, [0.88, 1.0, 1.24]), 0.12);
    animGroup.add(markNamedPart(makeMesh('tsuka_kashira', kashiraGeo, matHabaki)));
    kashiraGeo.dispose();

    const mekugiGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, L.rGrip * 1.95, 8);
    mekugiGeo.rotateZ(Math.PI * 0.5);
    const mekugi = makeMesh('tsuka_mekugi_pin', mekugiGeo, matHabaki);
    mekugi.position.set(0, gripTopY - 0.044 * S, 0);
    animGroup.add(mekugi);
    mekugiGeo.dispose();

    const menukiGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.034 * S, 0.018 * S, 0.004 * S, 2, 2.4), 0.14);
    const menukiL = makeMesh('tsuka_menuki_l', menukiGeo, matHabaki);
    menukiL.position.set(L.rGrip * 0.90, 0.028 * S, 0);
    animGroup.add(menukiL);
    const menukiR = makeMesh('tsuka_menuki_r', menukiGeo, matHabaki);
    menukiR.position.set(-L.rGrip * 0.90, -0.026 * S, 0);
    animGroup.add(menukiR);
    menukiGeo.dispose();

    // ---- 2. Seppa Spacers & Sculpted Mokko-Gata Tsuba (Handguard) ----
    const seppaGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.005 * S], [L.rGrip * 1.48, -0.005 * S], [L.rGrip * 1.54, 0],
        [L.rGrip * 1.48, 0.005 * S], [0, 0.005 * S]
    ], latheSeg, [0.92, 1.0, 1.28]), 0.12);
    const seppaLower = makeMesh('seppa_lower', seppaGeo, matHabaki);
    seppaLower.position.set(0, L.tsubaY - L.tsubaThickY * 0.5 - 0.003 * S, 0);
    animGroup.add(seppaLower);
    const seppaUpper = makeMesh('seppa_upper', seppaGeo, matHabaki);
    seppaUpper.position.set(0, L.tsubaY + L.tsubaThickY * 0.5 + 0.003 * S, 0);
    animGroup.add(seppaUpper);
    seppaGeo.dispose();

    const tsubaPts = [];
    const tsubaSamples = 24;
    for (let i = 0; i < tsubaSamples; i++) {
        const a = (i / tsubaSamples) * Math.PI * 2;
        const lobe = 1.0 - 0.10 * Math.pow(Math.cos(2 * a), 2);
        tsubaPts.push([Math.cos(a) * L.rTsubaX * lobe, Math.sin(a) * L.rTsubaZ * lobe]);
    }
    const tsubaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tsubaPts, L.tsubaThickY, 0.005 * S, {
        axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2
    }), 0.15);
    const tsubaMesh = markNamedPart(makeMesh('katana_tsuba', tsubaGeo, matGuard));
    tsubaMesh.position.set(0, L.tsubaY, 0);
    animGroup.add(tsubaMesh);
    tsubaGeo.dispose();

    const rimPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        const lobe = 1.0 - 0.10 * Math.pow(Math.cos(2 * a), 2);
        rimPts.push([Math.cos(a) * L.rTsubaX * lobe * 1.01, L.tsubaY, Math.sin(a) * L.rTsubaZ * lobe * 1.01]);
    }
    const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, 0.0065 * S, lodSeg(24, 16), 8, {
        closed: true, profile: 'round'
    }), 0.14);
    animGroup.add(markNamedPart(makeMesh('tsuba_rim_band', rimGeo, matHabaki)));
    rimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const studAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < studAngles.length; i++) {
        const a = studAngles[i];
        const sx = Math.cos(a) * L.rTsubaX * 0.68;
        const sz = Math.sin(a) * L.rTsubaZ * 0.68;
        const studTop = makeMesh(`tsuba_stud_top_${i}`, studGeo, matHabaki);
        studTop.position.set(sx, L.tsubaY + L.tsubaThickY * 0.5 + 0.002 * S, sz);
        animGroup.add(studTop);
        const studBot = makeMesh(`tsuba_stud_bot_${i}`, studGeo, matHabaki);
        studBot.position.set(sx, L.tsubaY - L.tsubaThickY * 0.5 - 0.002 * S, sz);
        animGroup.add(studBot);
    }
    studGeo.dispose();

    // ---- 3. Habaki Collar, Kamon Clan Crest Decals & Spirit Core Pivot ----
    const habakiBaseY = L.tsubaY + L.tsubaThickY * 0.5 + 0.005 * S;
    const habakiPts = [
        [-L.habakiW * 0.50, 0],
        [L.habakiW * 0.50, 0],
        [L.habakiW * 0.44, L.habakiH],
        [-L.habakiW * 0.44, L.habakiH]
    ];
    const habakiGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(habakiPts, L.habakiThickX, 0.004 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.14);
    const habakiMesh = markNamedPart(makeMesh('katana_habaki', habakiGeo, matHabaki));
    habakiMesh.position.set(0, habakiBaseY, 0);
    animGroup.add(habakiMesh);
    habakiGeo.dispose();

    const crestMat = makeCanvasDecal('mat_katana_kamon', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.guard;
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(ang) * rOuter * 0.42;
            const py = cy + Math.sin(ang) * rOuter * 0.42;
            ctx2d.beginPath();
            ctx2d.arc(px, py, rOuter * 0.24, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rOuter * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.25 });

    mountSurfaceDecal('habaki_crest_decal_l', habakiMesh, crestMat, [0.036 * S, 0.036 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('habaki_crest_decal_r', habakiMesh, crestMat, [0.036 * S, 0.036 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const coreY = L.tsubaY;
    const coreZ = L.rTsubaZ * 0.92;
    const bezelGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 8, 14);
    const bezelMesh = makeMesh('tsuba_gem_bezel', bezelGeo, matGuard);
    bezelMesh.position.set(0, coreY, coreZ);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ + 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // ---- 4. Curved Katana Blade (Sori), Mune Spine, Bo-Hi Fuller & Hamon Line ----
    const bladeBaseY = habakiBaseY + L.habakiH - 0.014 * S;
    const segs = 12;
    const evalSoriZ = (t) => -L.bladeCurve * Math.pow(t, 1.85);
    const evalWidth = (t) => L.bladeWBase * (1 - t) + L.bladeWTip * t;

    const bladePts = [];
    for (let i = 0; i <= segs; i++) {
        const t = (i / segs) * 0.90;
        const y = t * L.bladeLen;
        const zCenter = evalSoriZ(t);
        const halfW = evalWidth(t) * 0.5;
        bladePts.push([zCenter + halfW, y]);
    }
    const tipZ = evalSoriZ(1.0) - L.bladeWTip * 0.36;
    bladePts.push([evalSoriZ(0.96) + L.bladeWTip * 0.22, L.bladeLen * 0.965]);
    bladePts.push([tipZ, L.bladeLen]);
    for (let i = segs; i >= 0; i--) {
        const t = (i / segs) * 0.90;
        const y = t * L.bladeLen;
        const zCenter = evalSoriZ(t);
        const halfW = evalWidth(t) * 0.5;
        bladePts.push([zCenter - halfW, y]);
    }

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThickX, 0.0075 * S, {
        axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
    }), 0.16);
    const bladeMesh = markNamedPart(makeMesh('katana_blade', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const spinePts = [];
    const spineRadii = [];
    for (let i = 0; i <= 10; i++) {
        const t = (i / 10) * 0.94;
        const y = bladeBaseY + t * L.bladeLen;
        const z = evalSoriZ(t) - evalWidth(t) * 0.46;
        spinePts.push([0, y, z]);
        spineRadii.push(L.bladeThickX * (0.58 - 0.16 * t));
    }
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, spineRadii, lodSeg(18, 12), 8, {
        profile: 'd_trim', normalHint: [0, 0, -1]
    }), 0.12);
    animGroup.add(markNamedPart(makeMesh('katana_mune_spine', spineGeo, matSpine)));
    spineGeo.dispose();

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const bohiPts = [];
        const hamonPts = [];
        for (let i = 0; i <= 10; i++) {
            const t = 0.04 + (i / 10) * 0.80;
            const y = bladeBaseY + t * L.bladeLen;
            const zMid = evalSoriZ(t);
            const w = evalWidth(t);
            bohiPts.push([sx * (L.bladeThickX * 0.48), y, zMid - w * 0.18]);
            const wave = Math.sin(i * 1.7) * 0.0035 * S;
            hamonPts.push([sx * (L.bladeThickX * 0.45), y, zMid + w * 0.24 + wave]);
        }
        const bohiGeo = makeTaperedTube(bohiPts, 0.0038 * S, lodSeg(16, 10), 6, { profile: 'ribbon', aspect: 1.6 });
        animGroup.add(makeMesh(`katana_bohi_${sideTag}`, bohiGeo, matSpine));
        bohiGeo.dispose();

        const hamonGeo = makeTaperedTube(hamonPts, 0.0026 * S, lodSeg(18, 10), 6, { profile: 'ribbon', aspect: 1.4 });
        animGroup.add(makeMesh(`katana_hamon_${sideTag}`, hamonGeo, matGem, false));
        hamonGeo.dispose();
    }

    // ---- 5. Optional Skinned Pommel Tassel (Sageo Cord) ----
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rPommelRing, 0.005 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matHabaki);
        pommelRing.position.set(0, kashiraBotY - L.rPommelRing * 0.65, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = makeLatheProfile([
            [0, -0.012 * S], [0.011 * S, -0.008 * S], [0.014 * S, 0],
            [0.011 * S, 0.008 * S], [0, 0.012 * S]
        ], 10);
        const knotBead = makeMesh('tassel_knot_bead', knotGeo, matHabaki);
        knotBead.position.set(0, kashiraBotY - L.rPommelRing * 1.45, 0);
        animGroup.add(knotBead);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, kashiraBotY - L.rPommelRing * 1.55, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.010 * S], [0.012 * S, -0.142 * S, -0.016 * S]
        ], [0.013 * S, 0.021 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // ---- 6. Hardware Sockets & Analytical Collider ----
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.095 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + L.bladeLen, tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}