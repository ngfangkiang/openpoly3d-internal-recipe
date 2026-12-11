// Asset: dynamite_bundle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi dynamite stick cluster with cinch straps, brass blasting caps, braided fuse, spark core, and optional front timer.

export const meta = {
    id: 'dynamite_bundle',
    name: 'Dynamite Bundle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'explosive_prop', 'lit_fuse'],
    sceneTags: ['dynamite', 'explosive', 'mining', 'wild_west', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'mining_amber', 'tactical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stickCount: { type: 'number', group: 'structure', default: 7, min: 3, max: 7, step: 2 },
        hasTimerUnit: { type: 'boolean', group: 'structure', default: true },
        stickHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.03 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic 7-Stick Timer Bundle',
            values: { colorway: 'classic_red', accentColor: '', stickCount: 7, hasTimerUnit: true, stickHeight: 0.34, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 3-Stick Charge',
            values: { colorway: 'mining_amber', accentColor: '', stickCount: 3, hasTimerUnit: false, stickHeight: 0.26, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Demolition Pack',
            values: { colorway: 'classic_red', accentColor: '', stickCount: 7, hasTimerUnit: true, stickHeight: 0.44, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Lit Night Fuse Bundle',
            values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', stickCount: 7, hasTimerUnit: true, stickHeight: 0.36, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: '5-Stick Prospector Pack',
            values: { colorway: 'mining_amber', accentColor: '#FF3B6B', stickCount: 5, hasTimerUnit: false, stickHeight: 0.32, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['plunger_detonator_box', 'mining_powder_keg', 'prospector_pickaxe', 'brass_carbide_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeRecessedPanel,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red', 'mining_amber', 'tactical_slate'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawCount = clampInt(options.stickCount, 3, 7, 7);
    const stickCount = rawCount <= 4 ? 3 : (rawCount <= 6 ? 5 : 7);
    const hasTimerUnit = options.hasTimerUnit !== undefined ? Boolean(options.hasTimerUnit) : true;
    const stickHeight = clamp(options.stickHeight, 0.26, 0.44, 0.34);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, stickCount, hasTimerUnit, stickHeight, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        classic_red: { paper: '#C93B4B', paperDark: '#8F2432', strap: '#4E3220', brass: '#D4A24C', iron: '#3A414A', spark: '#FF9E2C', wireA: '#2F6FD6', wireB: '#E2B442' },
        mining_amber: { paper: '#D17A2B', paperDark: '#9A5218', strap: '#5A3A22', brass: '#D8AB54', iron: '#434A54', spark: '#FF7A1A', wireA: '#C93B4B', wireB: '#3B8C5A' },
        tactical_slate: { paper: '#525964', paperDark: '#363C45', strap: '#2A2F36', brass: '#B8C4D0', iron: '#2B3038', spark: '#00E5FF', wireA: '#FF3B6B', wireB: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red;
    const sparkHex = resolveHex(accentColor, pal.spark);

    const rStickVal = 0.036 * S;
    const gapVal = 0.0025 * S;
    const dCenterVal = rStickVal * 2 + gapVal;
    const rRingVal = stickCount === 3
        ? dCenterVal / Math.sqrt(3)
        : (stickCount === 5 ? dCenterVal / (2 * Math.sin(Math.PI / 5)) : dCenterVal);

    const stickCenters = [];
    if (stickCount === 3) {
        const angs = [-Math.PI * 0.5, Math.PI / 6, (5 * Math.PI) / 6];
        for (const a of angs) stickCenters.push([Math.cos(a) * rRingVal, Math.sin(a) * rRingVal]);
    } else if (stickCount === 5) {
        const a0 = Math.PI * 0.5 - Math.PI / 5;
        for (let i = 0; i < 5; i++) {
            const a = a0 + (i * Math.PI * 2) / 5;
            stickCenters.push([Math.cos(a) * rRingVal, Math.sin(a) * rRingVal]);
        }
    } else {
        stickCenters.push([0, 0]);
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            stickCenters.push([Math.cos(a) * rRingVal, Math.sin(a) * rRingVal]);
        }
    }

    let maxFrontZ = 0;
    let maxBackZ = 0;
    let maxSideX = 0;
    for (const [cx, cz] of stickCenters) {
        if (cz + rStickVal > maxFrontZ) maxFrontZ = cz + rStickVal;
        if (-cz + rStickVal > maxBackZ) maxBackZ = -cz + rStickVal;
        if (Math.abs(cx) + rStickVal > maxSideX) maxSideX = Math.abs(cx) + rStickVal;
    }

    const L = strictLayout({
        S,
        rStick: rStickVal,
        hStick: stickHeight * S,
        gap: gapVal,
        rRing: rRingVal,
        frontZ: maxFrontZ,
        backZ: -maxBackZ,
        sideX: maxSideX,
        strapYBot: stickHeight * S * 0.25,
        strapYTop: stickHeight * S * 0.75,
        rStrap: 0.0085 * S,
        strapPad: 0.009 * S,
        rCap: 0.013 * S,
        capH: 0.020 * S,
        ferruleY: stickHeight * S + 0.044 * S,
        timerW: Math.min(0.118 * S, Math.max(0.088 * S, maxSideX * 1.12)),
        timerH: Math.min(0.118 * S, stickHeight * S * 0.36),
        timerD: 0.044 * S
    });

    const matPaper = makeMat('mat_stick_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.62, metalness: 0.02,
        microTexture: true, microKind: 'cloth', weathering: roleProfile.weatheringPreset
    });
    const matPaperCap = makeMat('mat_stick_end', 'primary_surface', {
        color: pal.paperDark, roughness: 0.72, metalness: 0.01,
        microTexture: true, microKind: 'cloth'
    });
    const matStrap = makeMat('mat_strap_leather', 'secondary_trim', {
        color: pal.strap, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'leather'
    });
    const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matFuse = makeMat('mat_fuse_cord', 'cloth_accent', {
        color: '#D8C49E', roughness: 0.88, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket'
    });
    const matWireA = makeMat('mat_wire_a', 'cloth_accent', { color: pal.wireA, roughness: 0.46, metalness: 0.04 });
    const matWireB = makeMat('mat_wire_b', 'cloth_accent', { color: pal.wireB, roughness: 0.46, metalness: 0.04 });
    const matGlass = makeMat('mat_timer_glass', 'glass_clear', {
        color: '#D6F2FF', roughness: 0.09, metalness: 0.12,
        transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
    });
    const matSpark = makeMat('mat_spark_core', 'emissive_core', {
        color: sparkHex, roughness: 0.14, metalness: 0.05,
        emissive: sparkHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
        dayEmissive: sparkHex, dayEmissiveIntensity: 0.65,
        nightEmissive: sparkHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });

    const matTimerFace = makeCanvasDecal('mat_timer_face', (ctx, w, h) => {
        ctx.fillStyle = '#181D24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#384352';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#242C36';
        ctx.fillRect(42, 48, w - 84, h * 0.48);
        ctx.fillStyle = sparkHex;
        ctx.font = 'bold 116px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('00:05', w * 0.5, h * 0.34, w - 110);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('ARMED', w * 0.5, h * 0.74, w - 100);
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w * 0.22, h * 0.74, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3B8C5A';
        ctx.beginPath();
        ctx.arc(w * 0.78, h * 0.74, 18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.28, metalness: 0.05,
        dayEmissive: sparkHex, dayEmissiveIntensity: 0.22,
        nightEmissive: sparkHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matDangerPlaque = makeCanvasDecal('mat_danger_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#F2E5C6';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#23272E';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillRect(0, h - 46, w, 46);
        ctx.fillStyle = '#E2B442';
        for (let x = -40; x < w + 40; x += 64) {
            ctx.beginPath();
            ctx.moveTo(x, 0); ctx.lineTo(x + 28, 0); ctx.lineTo(x + 10, 46); ctx.lineTo(x - 18, 46);
            ctx.closePath(); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(x, h - 46); ctx.lineTo(x + 28, h - 46); ctx.lineTo(x + 10, h); ctx.lineTo(x - 18, h);
            ctx.closePath(); ctx.fill();
        }
        ctx.strokeStyle = '#9E2634';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 62, w - 40, h - 124);
        ctx.fillStyle = '#B82535';
        ctx.font = 'bold 124px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TNT', w * 0.5, h * 0.44, w - 90);
        ctx.fillStyle = '#23272E';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('BLASTING', w * 0.5, h * 0.72, w - 90);
    }, { width: 512, height: 384, transparent: false, roughness: 0.68, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red;
        const g = rHex(applied.accentColor, p.spark);
        if (matByName.mat_stick_paper) matByName.mat_stick_paper.color.set(p.paper);
        if (matByName.mat_stick_end) matByName.mat_stick_end.color.set(p.paperDark);
        if (matByName.mat_strap_leather) matByName.mat_strap_leather.color.set(p.strap);
        if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
        if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
        if (matByName.mat_wire_a) matByName.mat_wire_a.color.set(p.wireA);
        if (matByName.mat_wire_b) matByName.mat_wire_b.color.set(p.wireB);
        if (matByName.mat_spark_core) {
            matByName.mat_spark_core.color.set(g);
            setDayEmissive(matByName.mat_spark_core, g, 0.65);
            setNightEmissive(matByName.mat_spark_core, g, 1.85);
        }
        if (matByName.mat_timer_face) {
            setDayEmissive(matByName.mat_timer_face, g, 0.22);
            setNightEmissive(matByName.mat_timer_face, g, 1.25);
        }
    });

    const stickGeo = makeLatheProfile([
        [0, 0],
        [L.rStick * 0.72, 0],
        [L.rStick * 0.96, 0.011 * S],
        [L.rStick, 0.024 * S],
        [L.rStick * 1.02, L.hStick * 0.50],
        [L.rStick, L.hStick - 0.024 * S],
        [L.rStick * 0.94, L.hStick - 0.010 * S],
        [L.rStick * 0.70, L.hStick],
        [0, L.hStick]
    ], 16);

    const endFoldGeo = makeLatheProfile([
        [0, L.hStick - 0.006 * S],
        [L.rStick * 0.68, L.hStick - 0.006 * S],
        [L.rStick * 0.64, L.hStick + 0.004 * S],
        [0, L.hStick + 0.004 * S]
    ], 12);

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.hStick - 0.008 * S],
        [L.rCap * 1.15, L.hStick - 0.008 * S],
        [L.rCap * 1.15, L.hStick + L.capH * 0.35],
        [L.rCap * 0.88, L.hStick + L.capH * 0.45],
        [L.rCap * 0.88, L.hStick + L.capH],
        [0, L.hStick + L.capH]
    ], 12));

    for (let i = 0; i < stickCenters.length; i++) {
        const [cx, cz] = stickCenters[i];
        const stick = makeMesh(`dynamite_stick_${i + 1}`, stickGeo, matPaper);
        stick.position.set(cx, 0, cz);
        stick.rotation.y = (rand() - 0.5) * 0.5;
        animGroup.add(i === 0 ? markNamedPart(stick) : stick);

        const fold = makeMesh(`dynamite_end_fold_${i + 1}`, endFoldGeo, matPaperCap);
        fold.position.set(cx, 0, cz);
        animGroup.add(fold);

        const cap = makeMesh(`blasting_cap_${i + 1}`, capGeo, matBrass);
        cap.position.set(cx, 0, cz);
        animGroup.add(i === 0 ? markNamedPart(cap) : cap);

        const cordPts = [
            [cx, L.hStick + L.capH * 0.75, cz],
            [cx * 0.65, L.hStick + L.capH + 0.018 * S, cz * 0.65],
            [cx * 0.18, L.ferruleY - 0.008 * S, cz * 0.18],
            [0, L.ferruleY + 0.004 * S, 0]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0048 * S, 8, 6);
        animGroup.add(makeMesh(`primer_cord_${i + 1}`, cordGeo, matFuse));
        cordGeo.dispose();
    }
    stickGeo.dispose();
    endFoldGeo.dispose();
    capGeo.dispose();

    const evalSupportR = (theta) => {
        const ct = Math.cos(theta), st = Math.sin(theta);
        let hMax = L.rStick;
        for (const [cx, cz] of stickCenters) {
            const proj = cx * ct + cz * st + L.rStick * 1.02;
            if (proj > hMax) hMax = proj;
        }
        return hMax + L.strapPad;
    };

    const buildStrapRing = (name, yVal) => {
        const segs = 28;
        const pts = [];
        for (let k = 0; k < segs; k++) {
            const a = (k / segs) * Math.PI * 2;
            const r = evalSupportR(a);
            pts.push([Math.cos(a) * r, yVal, Math.sin(a) * r]);
        }
        const geo = makeTaperedTube(pts, L.rStrap, segs, 8, { closed: true, profile: 'strap', aspect: 2.3, normalHint: [0, 1, 0] });
        const mesh = makeMesh(name, geo, matStrap);
        animGroup.add(markNamedPart(mesh));
        geo.dispose();

        const rBack = evalSupportR(-Math.PI * 0.5);
        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.036 * S, 0.016 * S, 0.004 * S, 2, 2.4));
        const buckle = makeMesh(`${name}_buckle`, buckleGeo, matBrass);
        buckle.position.set(0, yVal, -rBack - 0.003 * S);
        animGroup.add(buckle);
        buckleGeo.dispose();

        const tabGeo = makeRoundedBox(0.022 * S, 0.030 * S, 0.012 * S, 0.003 * S, 1, 2.3);
        const tab = makeMesh(`${name}_keeper`, tabGeo, matStrap);
        tab.position.set(0.028 * S, yVal, -rBack + 0.002 * S);
        tab.rotation.y = 0.24;
        animGroup.add(tab);
        tabGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (const sideSgn of [-1, 1]) {
            const aSide = sideSgn > 0 ? 0 : Math.PI;
            const rSide = evalSupportR(aSide);
            const riv = makeMesh(`${name}_rivet_${sideSgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            riv.position.set(sideSgn * (rSide + 0.003 * S), yVal, 0);
            animGroup.add(riv);
        }
        rivetGeo.dispose();
    };

    buildStrapRing('cinch_strap_lower', L.strapYBot);
    buildStrapRing('cinch_strap_upper', L.strapYTop);

    const rBackTop = evalSupportR(-Math.PI * 0.5);
    const dRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 16));
    const dRing = makeMesh('rear_carry_ring', dRingGeo, matIron);
    dRing.position.set(0, L.strapYTop + 0.024 * S, -rBackTop - 0.008 * S);
    dRing.rotation.x = 0.22;
    animGroup.add(markNamedPart(dRing));
    dRingGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.ferruleY - 0.014 * S],
        [0.021 * S, L.ferruleY - 0.014 * S],
        [0.025 * S, L.ferruleY],
        [0.019 * S, L.ferruleY + 0.018 * S],
        [0, L.ferruleY + 0.018 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('fuse_junction_ferrule', ferruleGeo, matBrass)));
    ferruleGeo.dispose();

    const fusePts = [
        [0, L.ferruleY + 0.008 * S, 0],
        [-0.012 * S, L.ferruleY + 0.045 * S, 0.010 * S],
        [0.018 * S, L.ferruleY + 0.082 * S, 0.024 * S],
        [0.052 * S, L.ferruleY + 0.104 * S, 0.016 * S]
    ];
    const fuseTipPos = fusePts[fusePts.length - 1];
    const mainFuseGeo = makeTaperedTube(fusePts, [0.0095 * S, 0.0088 * S, 0.0082 * S, 0.0072 * S], 14, 8);
    animGroup.add(markNamedPart(makeMesh('main_braided_fuse', mainFuseGeo, matFuse)));
    mainFuseGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, fuseTipPos, {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 45, spinAxis: 'y', bobAmpMeters: 0.003, bobHz: 4.0 }
    });

    const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    corePivot.add(markNamedPart(makeMesh('fuse_spark_ember', emberGeo, matSpark, false)));
    emberGeo.dispose();

    const spikeGeo = makeRoundedBox(0.006 * S, 0.026 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + 0.4;
        const spike = makeMesh(`fuse_spark_ray_${i + 1}`, spikeGeo, matSpark, false);
        spike.position.set(Math.cos(a) * 0.018 * S, 0.010 * S, Math.sin(a) * 0.018 * S);
        spike.rotation.set(Math.sin(a) * 0.85, 0, -Math.cos(a) * 0.85);
        corePivot.add(spike);
    }
    spikeGeo.dispose();

    const rFrontMid = evalSupportR(Math.PI * 0.5);
    if (hasTimerUnit) {
        const timerY = L.hStick * 0.50;
        const timerZ = rFrontMid + L.timerD * 0.46;

        const housingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.timerW, L.timerH, L.timerD, 0.010 * S, 0.011 * S, 0.004 * S, { face: '+z' }
        ));
        const housing = makeMesh('timer_unit_housing', housingGeo, matIron);
        housing.position.set(0, timerY, timerZ);
        animGroup.add(markNamedPart(housing));
        housingGeo.dispose();

        mountSurfaceDecal('timer_face_decal', housing, matTimerFace, [L.timerW * 0.78, L.timerH * 0.72], {
            face: '+z', insideRecess: true, recessDepth: 0.009 * S, surfaceOffset: 0.002 * S
        });

        const glassGeo = makeRoundedBox(L.timerW * 0.82, L.timerH * 0.76, 0.004 * S, 0.002 * S, 1, 2.2);
        const glassMesh = makeMesh('timer_cover_glass', glassGeo, matGlass, false);
        glassMesh.position.set(0, timerY, timerZ + L.timerD * 0.5 - 0.003 * S);
        animGroup.add(glassMesh);
        glassGeo.dispose();

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.timerW * 0.76, 0.016 * S, L.timerD * 0.70, 0.003 * S, 1, 2.3));
        for (const [bName, bY] of [['timer_bracket_top', timerY + L.timerH * 0.50], ['timer_bracket_bot', timerY - L.timerH * 0.50]]) {
            const br = makeMesh(bName, bracketGeo, matBrass);
            br.position.set(0, bY, rFrontMid + 0.004 * S);
            animGroup.add(br);
        }
        bracketGeo.dispose();

        const boltGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
        for (const [bx, by, idx] of [[-1, 1, 1], [1, 1, 2], [-1, -1, 3], [1, -1, 4]]) {
            const bolt = makeMesh(`timer_bolt_${idx}`, boltGeo, matBrass);
            bolt.position.set(bx * (L.timerW * 0.42), timerY + by * (L.timerH * 0.40), timerZ + L.timerD * 0.50);
            animGroup.add(bolt);
        }
        boltGeo.dispose();

        const wirePairs = [
            ['timer_wire_left', -L.timerW * 0.24, matWireA],
            ['timer_wire_right', L.timerW * 0.24, matWireB]
        ];
        for (const [wName, wx, wMat] of wirePairs) {
            const wPts = [
                [wx, timerY + L.timerH * 0.44, timerZ],
                [wx * 1.18, L.hStick + 0.012 * S, rFrontMid + 0.016 * S],
                [wx * 0.45, L.ferruleY + 0.002 * S, 0.022 * S],
                [wx * 0.14, L.ferruleY - 0.002 * S, 0]
            ];
            const wGeo = makeTaperedTube(wPts, 0.0046 * S, 12, 6);
            animGroup.add(makeMesh(wName, wGeo, wMat));
            wGeo.dispose();
        }
    } else {
        const plaqueW = Math.min(0.112 * S, Math.max(0.082 * S, L.sideX * 1.04));
        const plaqueH = Math.min(0.086 * S, L.hStick * 0.28);
        const plaqueD = 0.012 * S;
        const plaqueGeo = makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.003 * S, 1, 2.4);
        const plaque = makeMesh('danger_band_plaque', plaqueGeo, matPaperCap);
        plaque.position.set(0, L.hStick * 0.50, rFrontMid + plaqueD * 0.35);
        animGroup.add(markNamedPart(plaque));
        plaqueGeo.dispose();

        mountSurfaceDecal('danger_plaque_decal', plaque, matDangerPlaque, [plaqueW * 0.90, plaqueH * 0.88], {
            face: '+z', surfaceOffset: 0.0035 * S
        });
    }

    addSocket('pickup_center', animGroup, [0, L.hStick * 0.50, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('vfx_fuse_tip', corePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_dynamite_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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