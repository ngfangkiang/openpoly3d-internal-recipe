// Asset: coupled_twin_rifle_magazines | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'coupled_twin_rifle_magazines',
    name: 'Coupled Twin Rifle Magazines',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'ammo_reload_pack'],
    sceneTags: ['magazine', 'ammo', 'rifle', 'tactical', 'coupled', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_fde', options: ['tactical_fde', 'obsidian_ops', 'ranger_olive', 'hazard_corps'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        magHeight: { type: 'number', group: 'proportion', default: 0.38, min: 0.30, max: 0.48, step: 0.03 },
        couplingStyle: { type: 'select', group: 'structure', default: 'clamp_bridge', options: ['clamp_bridge', 'tactical_tape'] },
        hasPullTabs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'FDE Clamped Twin', values: { colorway: 'tactical_fde', accentColor: '', magHeight: 0.38, couplingStyle: 'clamp_bridge', hasPullTabs: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 20RD Ops', values: { colorway: 'obsidian_ops', accentColor: '', magHeight: 0.30, couplingStyle: 'clamp_bridge', hasPullTabs: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Extended 40RD Ranger', values: { colorway: 'ranger_olive', accentColor: '', magHeight: 0.48, couplingStyle: 'clamp_bridge', hasPullTabs: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Ops Tritium', values: { colorway: 'obsidian_ops', accentColor: '#00E5FF', magHeight: 0.38, couplingStyle: 'tactical_tape', hasPullTabs: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Taped Hazard Twin', values: { colorway: 'hazard_corps', accentColor: '#FF9E2C', magHeight: 0.42, couplingStyle: 'tactical_tape', hasPullTabs: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'stylized_assault_carbine', 'tactical_med_stim_pack', 'modular_plate_carrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeLatheProfile,
        makeTaperedTube, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_fde', 'obsidian_ops', 'ranger_olive', 'hazard_corps'], 'tactical_fde');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const magHeight = clamp(options.magHeight, 0.30, 0.48, 0.38);
    const couplingStyle = pick(options.couplingStyle, ['clamp_bridge', 'tactical_tape'], 'clamp_bridge');
    const hasPullTabs = options.hasPullTabs !== undefined ? Boolean(options.hasPullTabs) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, magHeight, couplingStyle, hasPullTabs, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        tactical_fde: { body: '#A88964', rubber: '#2E333B', steel: '#4A525D', clamp: '#3A414A', accent: '#FF7A1A', glow: '#38F28A', tape: '#363C44' },
        obsidian_ops: { body: '#3B424C', rubber: '#22262C', steel: '#7D8896', clamp: '#525964', accent: '#2F6FD6', glow: '#00E5FF', tape: '#2E333B' },
        ranger_olive: { body: '#4D5E47', rubber: '#292E28', steel: '#5B646E', clamp: '#3F463D', accent: '#D4A24C', glow: '#7CFF50', tape: '#3B4538' },
        hazard_corps: { body: '#474E58', rubber: '#252930', steel: '#8B96A4', clamp: '#D48A28', accent: '#FF9E2C', glow: '#FF9E2C', tape: '#C98A2B' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_fde;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const magH = magHeight * S;
    const baseH = 0.032 * S;
    const curveZ = 0.044 * S * (magHeight / 0.38);
    const L = strictLayout({
        S,
        magH,
        baseH,
        magHalfW: 0.036 * S,
        magHalfD: 0.084 * S,
        magOffsetX: 0.056 * S,
        curveZ,
        yBot: baseH * 0.85,
        yTop: baseH * 0.85 + magH,
        feedLipH: 0.026 * S,
        rCartridge: 0.0115 * S,
        rBolt: 0.010 * S,
        rLoopTube: 0.0085 * S,
        staggerY: 0.016 * S,
        zMid: curveZ * 0.28
    });

    const evalMagZ = (u) => {
        const inv = 1 - u;
        return inv * inv * L.curveZ;
    };
    const evalMagSlopeX = (u) => {
        const dzDu = -2 * (1 - u) * L.curveZ;
        const dyDu = L.magH;
        return Math.atan2(dzDu, dyDu);
    };

    const matPoly = makeMat('mat_mag_polymer', 'primary_surface', {
        color: pal.body, roughness: 0.62, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_mag_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_mag_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matClamp = makeMat('mat_mag_clamp', 'metal_hardware', {
        color: pal.clamp, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matTape = makeMat('mat_mag_tape', 'cloth_accent', {
        color: pal.tape, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matAccent = makeMat('mat_mag_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.42, metalness: 0.06
    });
    const matBrass = makeMat('mat_ammo_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCopper = makeMat('mat_ammo_copper', 'metal_hardware', {
        color: '#C87442', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_mag_window_glass', 'glass_clear', {
        color: '#CFE8F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matEmissive = makeMat('mat_mag_tritium', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalStencil = makeCanvasDecal('decal_mag_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 24, 30, 0.82)';
        ctx.fillRect(16, 18, w - 32, h - 36);
        ctx.strokeStyle = '#F2C14E';
        ctx.lineWidth = 8;
        ctx.strokeRect(24, 26, w - 48, h - 52);
        ctx.fillStyle = '#F2C14E';
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo(42 + i * 34, 48);
            ctx.lineTo(62 + i * 34, 48);
            ctx.lineTo(48 + i * 34, 78);
            ctx.lineTo(28 + i * 34, 78);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 68px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('5.56', w * 0.5, h * 0.48, w - 72);
        ctx.fillStyle = '#F2C14E';
        ctx.font = 'bold 40px monospace';
        ctx.fillText('30RD // TWIN', w * 0.5, h * 0.74, w - 72);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_fde;
        const gHex = rHex(applied.accentColor, p.glow);
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_mag_polymer) matByName.mat_mag_polymer.color.set(p.body);
        if (matByName.mat_mag_rubber) matByName.mat_mag_rubber.color.set(p.rubber);
        if (matByName.mat_mag_steel) matByName.mat_mag_steel.color.set(p.steel);
        if (matByName.mat_mag_clamp) matByName.mat_mag_clamp.color.set(p.clamp);
        if (matByName.mat_mag_tape) matByName.mat_mag_tape.color.set(p.tape);
        if (matByName.mat_mag_accent) matByName.mat_mag_accent.color.set(aHex);
        if (matByName.mat_mag_tritium) {
            matByName.mat_mag_tritium.color.set(gHex);
            setDayEmissive(matByName.mat_mag_tritium, gHex, 0.25);
            setNightEmissive(matByName.mat_mag_tritium, gHex, 1.55);
        }
    });

    const hw = L.magHalfW;
    const hd = L.magHalfD;
    const ch = 0.011 * S;
    const magProfile = [
        [-hw + ch, -hd],
        [hw - ch, -hd],
        [hw, -hd + ch],
        [hw, hd - ch],
        [hw - ch, hd],
        [-hw + ch, hd],
        [-hw, hd - ch],
        [-hw, -hd + ch]
    ];

    const spinePoints = [];
    const spineStations = [];
    const segs = 6;
    for (let i = 0; i <= segs; i++) {
        const u = i / segs;
        spinePoints.push([0, L.yBot + u * L.magH, evalMagZ(u)]);
        const sX = u > 0.85 ? 0.96 : 1.0;
        const sY = u > 0.85 ? 0.95 : 1.0;
        spineStations.push({ t: u, profile: magProfile, scaleX: sX, scaleY: sY });
    }
    const magBodyGeo = makeLoftSurface(spinePoints, spineStations, {
        tubularSeg: 14,
        radialSeg: 8,
        normalHint: [1, 0, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: false
    });

    const caseLen = 0.092 * S;
    const bulletLen = 0.044 * S;
    const rC = L.rCartridge;
    const brassCaseGeo = makeLatheProfile([
        [0, 0],
        [rC * 1.05, 0],
        [rC * 1.05, 0.008 * S],
        [rC * 0.84, 0.011 * S],
        [rC * 1.0, 0.015 * S],
        [rC * 0.96, caseLen * 0.72],
        [rC * 0.70, caseLen * 0.86],
        [rC * 0.68, caseLen],
        [0, caseLen]
    ], 12);
    const bulletTipGeo = makeLatheProfile([
        [0, caseLen - 0.004 * S],
        [rC * 0.66, caseLen - 0.004 * S],
        [rC * 0.64, caseLen + bulletLen * 0.35],
        [rC * 0.36, caseLen + bulletLen * 0.76],
        [0, caseLen + bulletLen]
    ], 12);

    const sides = [
        { tag: 'l', signX: 1, extraTopY: 0 },
        { tag: 'r', signX: -1, extraTopY: L.staggerY }
    ];

    let stencilHostMesh = null;

    for (const side of sides) {
        const cx = side.signX * L.magOffsetX;
        const bodyMesh = markNamedPart(makeMesh(`mag_${side.tag}_body`, magBodyGeo, matPoly));
        bodyMesh.position.set(cx, 0, 0);
        animGroup.add(bodyMesh);

        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.magHalfW * 2 + 0.016 * S,
            L.baseH,
            L.magHalfD * 2 + 0.022 * S,
            0.006 * S, 2, 2.3
        ));
        const baseMesh = markNamedPart(makeMesh(`mag_${side.tag}_baseplate`, baseGeo, matRubber));
        baseMesh.position.set(cx, L.baseH * 0.5, evalMagZ(0) + 0.004 * S);
        animGroup.add(baseMesh);
        baseGeo.dispose();

        const lockBtnGeo = makeRoundedBox(0.024 * S, 0.008 * S, 0.032 * S, 0.002 * S, 1, 2.2);
        const lockBtn = makeMesh(`mag_${side.tag}_floor_lock`, lockBtnGeo, matSteel);
        lockBtn.position.set(cx, L.baseH + 0.001 * S, evalMagZ(0) + L.magHalfD + 0.005 * S);
        animGroup.add(lockBtn);
        lockBtnGeo.dispose();

        for (const [ri, uRib] of [0.24, 0.48, 0.72].entries()) {
            const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(
                L.magHalfW * 2 + 0.011 * S,
                0.014 * S,
                L.magHalfD * 2 + 0.012 * S,
                0.004 * S, 1, 2.3
            ));
            const ribMesh = makeMesh(`mag_${side.tag}_rib_${ri + 1}`, ribGeo, matPoly);
            ribMesh.position.set(cx, L.yBot + uRib * L.magH, evalMagZ(uRib));
            ribMesh.rotation.x = evalMagSlopeX(uRib);
            animGroup.add(ribMesh);
            ribGeo.dispose();
        }

        const winU = 0.58;
        const winY = L.yBot + winU * L.magH;
        const winZ = evalMagZ(winU);
        const winW = 0.016 * S;
        const winH = L.magH * 0.34;
        const winD = 0.044 * S;
        const winFace = side.signX > 0 ? '+x' : '-x';
        const winPanelGeo = makeRecessedPanel(winW, winH, winD, 0.006 * S, 0.008 * S, 0.002 * S, { upAxis: winFace });
        const winPanel = makeMesh(`mag_${side.tag}_window_frame`, winPanelGeo, matRubber);
        winPanel.position.set(cx + side.signX * (L.magHalfW + 0.003 * S), winY, winZ);
        winPanel.rotation.x = evalMagSlopeX(winU);
        animGroup.add(winPanel);
        winPanelGeo.dispose();

        const glassGeo = makeRoundedBox(0.003 * S, winH - 0.014 * S, winD - 0.014 * S, 0.001 * S, 1, 2.0);
        const glassMesh = makeMesh(`mag_${side.tag}_window_glass`, glassGeo, matGlass, false);
        glassMesh.position.set(cx + side.signX * (L.magHalfW + 0.008 * S), winY, winZ);
        glassMesh.rotation.x = evalMagSlopeX(winU);
        animGroup.add(glassMesh);
        glassGeo.dispose();

        const brassBarGeo = makeRoundedBox(0.006 * S, 0.010 * S, winD - 0.020 * S, 0.002 * S, 1, 2.0);
        for (let bi = 0; bi < 3; bi++) {
            const bMesh = makeMesh(`mag_${side.tag}_window_round_${bi + 1}`, brassBarGeo, matBrass);
            bMesh.position.set(
                cx + side.signX * (L.magHalfW + 0.004 * S),
                winY + (bi - 1) * (winH * 0.24),
                winZ
            );
            bMesh.rotation.x = evalMagSlopeX(winU);
            animGroup.add(bMesh);
        }
        brassBarGeo.dispose();

        const spineLedGeo = makeRoundedBox(0.014 * S, 0.042 * S, 0.010 * S, 0.003 * S, 1, 2.2);
        const spineLed = makeMesh(`mag_${side.tag}_tritium_bar`, spineLedGeo, matEmissive, false);
        spineLed.position.set(cx, L.yBot + L.magH * 0.78, evalMagZ(0.78) - L.magHalfD - 0.002 * S);
        spineLed.rotation.x = evalMagSlopeX(0.78);
        animGroup.add(spineLed);
        spineLedGeo.dispose();

        const towerH = 0.042 * S + side.extraTopY;
        const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.magHalfW * 1.92,
            towerH,
            L.magHalfD * 1.90,
            0.005 * S, 1, 2.4
        ));
        const towerMesh = makeMesh(`mag_${side.tag}_upper_tower`, towerGeo, matSteel);
        towerMesh.position.set(cx, L.yTop + towerH * 0.32, 0);
        animGroup.add(towerMesh);
        towerGeo.dispose();

        if (side.tag === 'l') {
            const labelPlateGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.010 * S, 0.002 * S, 1, 2.2);
            const labelPlate = makeMesh('mag_l_stencil_plate', labelPlateGeo, matClamp);
            labelPlate.position.set(cx, L.yBot + L.magH * 0.84, evalMagZ(0.84) + L.magHalfD + 0.003 * S);
            animGroup.add(labelPlate);
            labelPlateGeo.dispose();
            stencilHostMesh = labelPlate;
        }

        const topLipY = L.yTop + towerH * 0.82;
        const lipWallGeo = makeRoundedBox(0.011 * S, L.feedLipH, L.magHalfD * 1.55, 0.003 * S, 1, 2.2);
        for (const [li, lx] of [-1, 1].entries()) {
            const lip = makeMesh(`mag_${side.tag}_feed_lip_${li + 1}`, lipWallGeo, matSteel);
            lip.position.set(cx + lx * (L.magHalfW * 0.78), topLipY + L.feedLipH * 0.35, -0.006 * S);
            lip.rotation.z = -lx * 0.18;
            animGroup.add(lip);
        }
        lipWallGeo.dispose();

        const followerGeo = makeRoundedBox(L.magHalfW * 1.35, 0.016 * S, L.magHalfD * 1.50, 0.004 * S, 1, 2.2);
        const follower = makeMesh(`mag_${side.tag}_follower`, followerGeo, matAccent);
        follower.position.set(cx, topLipY + 0.002 * S, -0.002 * S);
        animGroup.add(follower);
        followerGeo.dispose();

        for (const [ci, cOffX, cOffY] of [[1, -0.009 * S, 0.014 * S], [2, 0.009 * S, 0.022 * S]]) {
            const caseMesh = makeMesh(`mag_${side.tag}_cartridge_case_${ci}`, brassCaseGeo, matBrass);
            caseMesh.position.set(cx + cOffX, topLipY + cOffY, -L.magHalfD * 0.76);
            caseMesh.rotation.x = Math.PI * 0.5 - 0.06;
            animGroup.add(caseMesh);

            const tipMesh = makeMesh(`mag_${side.tag}_cartridge_tip_${ci}`, bulletTipGeo, matCopper);
            tipMesh.position.set(cx + cOffX, topLipY + cOffY, -L.magHalfD * 0.76);
            tipMesh.rotation.x = Math.PI * 0.5 - 0.06;
            animGroup.add(tipMesh);
        }

        if (hasPullTabs) {
            const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(
                L.magHalfW * 2 + 0.022 * S,
                0.054 * S,
                L.magHalfD * 2 + 0.024 * S,
                0.008 * S, 2, 2.3
            ));
            const bootMesh = makeMesh(`mag_${side.tag}_rubber_boot`, bootGeo, matRubber);
            bootMesh.position.set(cx, L.baseH + 0.024 * S, evalMagZ(0.08));
            bootMesh.rotation.x = evalMagSlopeX(0.08);
            animGroup.add(bootMesh);
            bootGeo.dispose();

            const zBase = evalMagZ(0);
            const loopPts = [
                [cx, L.baseH * 0.65, zBase + L.magHalfD * 0.45],
                [cx, -0.022 * S, zBase + L.magHalfD * 0.32],
                [cx, -0.032 * S, zBase],
                [cx, -0.022 * S, zBase - L.magHalfD * 0.32],
                [cx, L.baseH * 0.65, zBase - L.magHalfD * 0.45]
            ];
            const loopGeo = makeTaperedTube(loopPts, L.rLoopTube, 14, 8, { profile: 'strap', aspect: 1.5, normalHint: [1, 0, 0] });
            const loopMesh = markNamedPart(makeMesh(`mag_${side.tag}_pull_loop`, loopGeo, matAccent));
            animGroup.add(loopMesh);
            loopGeo.dispose();
        }
    }

    magBodyGeo.dispose();
    brassCaseGeo.dispose();
    bulletTipGeo.dispose();

    const spacerW = (L.magOffsetX - L.magHalfW) * 2 + 0.018 * S;
    const spacerU = 0.52;
    const spacerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        spacerW,
        L.magH * 0.36,
        L.magHalfD * 1.65,
        0.005 * S, 1, 2.3
    ));
    const spacerMesh = markNamedPart(makeMesh('coupler_center_spacer', spacerGeo, matRubber));
    spacerMesh.position.set(0, L.yBot + spacerU * L.magH, evalMagZ(spacerU));
    spacerMesh.rotation.x = evalMagSlopeX(spacerU);
    animGroup.add(spacerMesh);
    spacerGeo.dispose();

    if (couplingStyle === 'clamp_bridge') {
        const spanW = (L.magOffsetX + L.magHalfW) * 2 + 0.028 * S;
        const barH = 0.034 * S;
        const barThick = 0.022 * S;
        const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBolt * 1.15, 0],
            [L.rBolt * 1.15, 0.014 * S],
            [L.rBolt * 0.72, 0.016 * S],
            [L.rBolt * 0.72, 0.026 * S],
            [0, 0.026 * S]
        ], 8));

        for (const [ci, uClamp] of [0.40, 0.62].entries()) {
            const cy = L.yBot + uClamp * L.magH;
            const cz = evalMagZ(uClamp);
            const rx = evalMagSlopeX(uClamp);

            const frontBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanW, barH, barThick, 0.005 * S, 2, 2.4));
            const frontBar = markNamedPart(makeMesh(`coupler_front_bar_${ci + 1}`, frontBarGeo, matClamp));
            frontBar.position.set(0, cy, cz + L.magHalfD + barThick * 0.35);
            frontBar.rotation.x = rx;
            animGroup.add(frontBar);
            frontBarGeo.dispose();

            const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanW, barH, barThick, 0.005 * S, 2, 2.4));
            const rearBar = makeMesh(`coupler_rear_bar_${ci + 1}`, rearBarGeo, matClamp);
            rearBar.position.set(0, cy, cz - L.magHalfD - barThick * 0.35);
            rearBar.rotation.x = rx;
            animGroup.add(rearBar);
            rearBarGeo.dispose();

            for (const [si, sx] of [-1, 1].entries()) {
                const sideStrapGeo = makeRoundedBox(0.016 * S, barH * 0.92, L.magHalfD * 2 + barThick * 1.2, 0.004 * S, 1, 2.2);
                const sideStrap = makeMesh(`coupler_side_strap_${ci + 1}_${si + 1}`, sideStrapGeo, matClamp);
                sideStrap.position.set(sx * (spanW * 0.5 - 0.006 * S), cy, cz);
                sideStrap.rotation.x = rx;
                animGroup.add(sideStrap);
                sideStrapGeo.dispose();
            }

            const knobFront = makeMesh(`coupler_bolt_front_${ci + 1}`, boltGeo, matSteel);
            knobFront.position.set(0, cy, cz + L.magHalfD + barThick * 0.72);
            knobFront.rotation.x = Math.PI * 0.5 + rx;
            animGroup.add(knobFront);

            const knobRear = makeMesh(`coupler_bolt_rear_${ci + 1}`, boltGeo, matSteel);
            knobRear.position.set(0, cy, cz - L.magHalfD - barThick * 0.72);
            knobRear.rotation.x = -Math.PI * 0.5 + rx;
            animGroup.add(knobRear);
        }
        boltGeo.dispose();
    } else {
        const wrapHalfW = L.magOffsetX + L.magHalfW + 0.011 * S;
        const wrapHalfD = L.magHalfD + 0.011 * S;
        for (const [ti, uTape] of [0.38, 0.50, 0.62].entries()) {
            const cy = L.yBot + uTape * L.magH;
            const cz = evalMagZ(uTape);
            const jitter = (rand() - 0.5) * 0.06;
            const pts = [
                [-wrapHalfW, cy, cz + wrapHalfD * 0.85],
                [wrapHalfW, cy + jitter * 0.08 * S, cz + wrapHalfD * 0.85],
                [wrapHalfW, cy, cz - wrapHalfD * 0.85],
                [-wrapHalfW, cy - jitter * 0.08 * S, cz - wrapHalfD * 0.85]
            ];
            const tapeGeo = makeTaperedTube(pts, 0.016 * S, 20, 6, {
                profile: 'strap', aspect: 2.2, closed: true, normalHint: [0, 1, 0]
            });
            const tapeMesh = markNamedPart(makeMesh(`coupler_tape_band_${ti + 1}`, tapeGeo, matTape));
            tapeMesh.rotation.z = jitter;
            animGroup.add(tapeMesh);
            tapeGeo.dispose();
        }

        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.2));
        const buckle = makeMesh('coupler_retention_clasp', buckleGeo, matAccent);
        buckle.position.set(0, L.yBot + 0.50 * L.magH, evalMagZ(0.50) + wrapHalfD + 0.006 * S);
        animGroup.add(buckle);
        buckleGeo.dispose();
    }

    if (stencilHostMesh) {
        mountSurfaceDecal('decal_mag_l_caliber', stencilHostMesh, decalStencil, [0.048 * S, 0.026 * S], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    addSocket('pickup_center', animGroup, [0, L.magH * 0.52, L.zMid], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_twin_mags_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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