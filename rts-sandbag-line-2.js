// Asset: rts_sandbag_line | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical curved sandbag fortification line with rear duckboard firing step,
// retaining stakes, and optional barbed-wire, ammo crate, and night strobe beacon.

export const meta = {
    id: 'rts_sandbag_line',
    name: 'RTS Sandbag Line',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['tactical_cover', 'modular_line_snap', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['rts', 'sandbag', 'barricade', 'fortification', 'cover', 'military', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_canvas', options: ['olive_canvas', 'desert_khaki', 'urban_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lineLength: { type: 'number', group: 'proportion', default: 3.2, min: 2.4, max: 4.0, step: 0.4 },
        bagRows: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasTacticalKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Frontline Cover', values: { colorway: 'olive_canvas', accentColor: '', lineLength: 3.2, bagRows: 4, hasTacticalKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Field Berm', values: { colorway: 'olive_canvas', accentColor: '', lineLength: 2.4, bagRows: 3, hasTacticalKit: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Desert Bastion', values: { colorway: 'desert_khaki', accentColor: '', lineLength: 4.0, bagRows: 5, hasTacticalKit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Perimeter Line', values: { colorway: 'urban_slate', accentColor: '#00E5FF', lineLength: 3.6, bagRows: 4, hasTacticalKit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Bare Redoubt', values: { colorway: 'desert_khaki', accentColor: '#FF9E2C', lineLength: 2.8, bagRows: 5, hasTacticalKit: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_watchtower_bunker', 'rts_supply_depot', 'rts_barbed_wire_fence', 'rts_radar_relay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_canvas', 'desert_khaki', 'urban_slate'], 'olive_canvas');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lineLength = clamp(options.lineLength, 2.4, 4.0, 3.2);
    const bagRows = clampInt(options.bagRows, 3, 5, 4);
    const hasTacticalKit = options.hasTacticalKit !== undefined ? Boolean(options.hasTacticalKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, lineLength, bagRows, hasTacticalKit, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        olive_canvas: {
            bagMain: '#9C8E68', bagAlt: '#827654', earth: '#6A5B47', stone: '#767D86',
            timber: '#7D5836', crate: '#4E6342', steel: '#3B424B', brass: '#D4A24C', glow: '#FF9E2C'
        },
        desert_khaki: {
            bagMain: '#D4BC8B', bagAlt: '#BFA472', earth: '#A88960', stone: '#9A8B76',
            timber: '#8A633C', crate: '#8C7A52', steel: '#4A4640', brass: '#D9A74A', glow: '#FF9E2C'
        },
        urban_slate: {
            bagMain: '#8A8D84', bagAlt: '#71756E', earth: '#565A60', stone: '#68707A',
            timber: '#694F38', crate: '#465464', steel: '#343B44', brass: '#C99A48', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_canvas;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bagH = 0.21 * S;
    const rowStepY = bagH * 0.86;
    const plinthH = 0.16 * S;
    const wallBaseY = plinthH - 0.02 * S;
    const wallTopY = wallBaseY + (bagRows - 1) * rowStepY + bagH;

    const L = strictLayout({
        S,
        lineW: lineLength * S,
        plinthW: (lineLength + 0.62) * S,
        plinthH,
        plinthD: 1.72 * S,
        bagW: 0.56 * S,
        bagH,
        bagD: 0.34 * S,
        rowStepY,
        bagRows,
        wallBaseY,
        wallTopY,
        arcDepth: 0.15 * S,
        stepW: Math.max(1.4, lineLength - 0.7) * S,
        stepD: 0.44 * S,
        stepH: 0.10 * S,
        rPost: 0.036 * S,
        rWire: 0.011 * S,
        rBeacon: 0.068 * S
    });

    const matBagMain = makeMat('mat_sandbag_primary', 'cloth_accent', {
        color: pal.bagMain, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matBagAlt = makeMat('mat_sandbag_alt', 'cloth_accent', {
        color: pal.bagAlt, roughness: 0.89, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matEarth = makeMat('mat_earth_plinth', 'stone_mineral', {
        color: pal.earth, roughness: 0.91, metalness: 0.01, microKind: 'stone'
    });
    const matStone = makeMat('mat_berm_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matTimber = makeMat('mat_trench_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matCrate = makeMat('mat_tactical_crate', 'primary_surface', {
        color: pal.crate, roughness: 0.50, metalness: 0.12, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_tactical_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_tactical_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBeacon = makeMat('mat_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_canvas;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sandbag_primary) matByName.mat_sandbag_primary.color.set(p.bagMain);
        if (matByName.mat_sandbag_alt) matByName.mat_sandbag_alt.color.set(p.bagAlt);
        if (matByName.mat_earth_plinth) matByName.mat_earth_plinth.color.set(p.earth);
        if (matByName.mat_berm_stone) matByName.mat_berm_stone.color.set(p.stone);
        if (matByName.mat_trench_timber) matByName.mat_trench_timber.color.set(p.timber);
        if (matByName.mat_tactical_crate) matByName.mat_tactical_crate.color.set(p.crate);
        if (matByName.mat_tactical_steel) matByName.mat_tactical_steel.color.set(p.steel);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_beacon_glow, g, 0.24);
            setNightEmissive(matByName.mat_beacon_glow, g, 1.55);
        }
    });

    const evalArcZ = (x) => {
        const u = Math.max(-1, Math.min(1, x / (L.lineW * 0.5)));
        return L.arcDepth * (0.45 - u * u);
    };
    const evalArcYaw = (x) => {
        const halfW = L.lineW * 0.5;
        const u = Math.max(-1, Math.min(1, x / halfW));
        const dzdx = (-2 * L.arcDepth * u) / halfW;
        return -Math.atan(dzdx);
    };

    const plinthNodes = [];
    const wallNodes = [];

    const mainPlinth = markNamedPart(makeMesh(
        'earth_berm_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.35, 0.92),
        matEarth
    ));
    mainPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(mainPlinth);
    plinthNodes.push(mainPlinth);

    const frontShoulder = makeMesh(
        'earth_berm_shoulder_front',
        makeRoundedBox(L.lineW * 0.88, 0.09 * S, 0.58 * S, 0.035 * S, 2, 2.3, 0.86),
        matEarth
    );
    frontShoulder.position.set(0, L.plinthH + 0.025 * S, 0.34 * S);
    animGroup.add(frontShoulder);
    plinthNodes.push(frontShoulder);

    const rearShoulder = makeMesh(
        'earth_berm_shoulder_rear',
        makeRoundedBox(L.lineW * 0.84, 0.07 * S, 0.52 * S, 0.03 * S, 2, 2.3, 0.88),
        matEarth
    );
    rearShoulder.position.set(0, L.plinthH + 0.015 * S, -0.36 * S);
    animGroup.add(rearShoulder);
    plinthNodes.push(rearShoulder);

    const rockGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.05, seed: 17 });
    const rockSpots = [
        [-L.lineW * 0.38, 0.52 * S, 1.05],
        [L.lineW * 0.24, 0.56 * S, 0.85],
        [L.lineW * 0.42, -0.50 * S, 0.95],
        [-L.lineW * 0.18, -0.58 * S, 0.80]
    ];
    for (let i = 0; i < rockSpots.length; i++) {
        const [rx, rz, rs] = rockSpots[i];
        const rock = makeMesh(`berm_stone_${i + 1}`, rockGeo, matStone);
        rock.position.set(rx, L.plinthH + 0.02 * S, rz);
        rock.scale.setScalar(rs);
        rock.rotation.set((rand() - 0.5) * 0.15, rand() * Math.PI * 2, (rand() - 0.5) * 0.15);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    const fullBagGeo = makeRoundedBox(L.bagW, L.bagH, L.bagD, L.bagH * 0.42, 2, 2.25);
    const halfBagGeo = makeRoundedBox(L.bagW * 0.62, L.bagH, L.bagD, L.bagH * 0.42, 2, 2.25);
    const tieCollarGeo = makeRoundedBox(0.055 * S, L.bagH * 0.56, L.bagD * 0.62, 0.018 * S, 1, 2.5);

    const bagPitchX = L.bagW * 0.94;
    const baseCols = Math.max(4, Math.round(L.lineW / bagPitchX));
    let bagIdx = 0;

    for (let r = 0; r < L.bagRows; r++) {
        const isOdd = r % 2 === 1;
        const cols = isOdd ? baseCols - 1 : baseCols;
        const rowY = L.wallBaseY + r * L.rowStepY + L.bagH * 0.5;
        const rowTaperZ = 1.0 - r * 0.03;

        for (let c = 0; c < cols; c++) {
            const isTopNotch = r === L.bagRows - 1 && c === Math.floor(cols * 0.5);
            if (isTopNotch) continue;

            bagIdx++;
            const bx = (c - (cols - 1) * 0.5) * bagPitchX;
            const bz = evalArcZ(bx) + (rand() - 0.5) * 0.016 * S;
            const byaw = evalArcYaw(bx) + (rand() - 0.5) * 0.05;
            const bagMat = (r + c) % 3 === 0 ? matBagAlt : matBagMain;

            const bagMesh = makeMesh(`sandbag_r${r + 1}_c${c + 1}`, fullBagGeo, bagMat);
            if (r === 0 && c === 0) markNamedPart(bagMesh);
            bagMesh.position.set(bx, rowY, bz);
            bagMesh.rotation.set((rand() - 0.5) * 0.04, byaw, (rand() - 0.5) * 0.045);
            bagMesh.scale.set(1.0, 1.0, rowTaperZ);
            animGroup.add(bagMesh);
            wallNodes.push(bagMesh);

            if (r === L.bagRows - 1 && (c === 0 || c === cols - 1)) {
                const tie = makeMesh(`sandbag_tie_${bagIdx}`, tieCollarGeo, matBrass);
                const endDir = c === 0 ? -1 : 1;
                tie.position.set(
                    bx + Math.cos(byaw) * endDir * (L.bagW * 0.44),
                    rowY,
                    bz - Math.sin(byaw) * endDir * (L.bagW * 0.44)
                );
                tie.rotation.y = byaw;
                animGroup.add(tie);
            }
        }

        if (isOdd) {
            for (const sgn of [-1, 1]) {
                const ex = sgn * ((cols * 0.5) * bagPitchX - L.bagW * 0.08);
                const ez = evalArcZ(ex) - 0.06 * S;
                const eyaw = evalArcYaw(ex) + sgn * 0.34;
                const endBag = makeMesh(`sandbag_wing_r${r + 1}_${sgn > 0 ? 'l' : 'r'}`, halfBagGeo, matBagAlt);
                endBag.position.set(ex, rowY, ez);
                endBag.rotation.set(0, eyaw, (rand() - 0.5) * 0.04);
                animGroup.add(endBag);
                wallNodes.push(endBag);
            }
        }
    }

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flankX = sgn * (L.lineW * 0.5 - 0.14 * S);
        for (let fr = 0; fr < Math.min(3, L.bagRows - 1); fr++) {
            const fy = L.wallBaseY + fr * L.rowStepY + L.bagH * 0.5;
            const fz = evalArcZ(flankX) - 0.28 * S - fr * 0.02 * S;
            const flankBag = makeMesh(`sandbag_buttress_${tag}_${fr + 1}`, halfBagGeo, fr % 2 === 0 ? matBagMain : matBagAlt);
            flankBag.position.set(flankX, fy, fz);
            flankBag.rotation.set(0, sgn * (Math.PI * 0.44), (rand() - 0.5) * 0.04);
            animGroup.add(flankBag);
            wallNodes.push(flankBag);
        }
    }
    fullBagGeo.dispose();
    halfBagGeo.dispose();
    tieCollarGeo.dispose();

    const embrasurePlate = markNamedPart(makeMesh(
        'firing_rest_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.055 * S, 0.38 * S, 0.012 * S, 1, 2.6)),
        matSteel
    ));
    embrasurePlate.position.set(0, L.wallTopY - L.rowStepY - 0.01 * S, evalArcZ(0));
    animGroup.add(embrasurePlate);
    wallNodes.push(embrasurePlate);

    const stakeH = L.wallTopY - L.plinthH + 0.14 * S;
    const stakeGeo = makeLatheProfile([
        [0, 0],
        [L.rPost, 0],
        [L.rPost * 0.96, stakeH * 0.84],
        [L.rPost * 0.55, stakeH * 0.95],
        [0, stakeH]
    ], 8);
    const stakeXs = [-L.lineW * 0.42, -L.lineW * 0.16, L.lineW * 0.16, L.lineW * 0.42];
    for (let i = 0; i < stakeXs.length; i++) {
        const sx = stakeXs[i];
        const szFront = evalArcZ(sx) + L.bagD * 0.5 + 0.03 * S;
        const szRear = evalArcZ(sx) - L.bagD * 0.5 - 0.03 * S;

        const frontStake = makeMesh(`retaining_stake_f_${i + 1}`, stakeGeo, matTimber);
        if (i === 0) markNamedPart(frontStake);
        frontStake.position.set(sx, L.plinthH - 0.03 * S, szFront);
        frontStake.rotation.set(-0.08, 0, (rand() - 0.5) * 0.05);
        animGroup.add(frontStake);

        const rearStake = makeMesh(`retaining_stake_b_${i + 1}`, stakeGeo, matTimber);
        rearStake.position.set(sx, L.plinthH - 0.03 * S, szRear);
        rearStake.rotation.set(0.06, 0, (rand() - 0.5) * 0.05);
        animGroup.add(rearStake);

        makeStrutBetween(
            `stake_brace_${i + 1}`,
            [sx, L.plinthH + 0.01 * S, szRear - 0.24 * S],
            [sx, L.plinthH + stakeH * 0.62, szRear],
            0.024 * S,
            matTimber,
            { parent: animGroup, embed: 0.02 * S }
        );
    }
    stakeGeo.dispose();

    const sleeperGeo = makeRoundedBox(L.stepW, 0.05 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    const stepBaseY = L.plinthH + 0.025 * S;
    const stepCenterZ = -0.44 * S;
    for (const [si, dz] of [[1, -0.14 * S], [2, 0.14 * S]]) {
        const sleeper = makeMesh(`duckboard_sleeper_${si}`, sleeperGeo, matTimber);
        sleeper.position.set(0, stepBaseY, stepCenterZ + dz);
        animGroup.add(sleeper);
        plinthNodes.push(sleeper);
    }
    sleeperGeo.dispose();

    const slatCount = Math.max(5, Math.round(L.stepW / (0.28 * S)));
    const slatW = (L.stepW / slatCount) * 0.84;
    const slatGeo = makeRoundedBox(slatW, 0.042 * S, L.stepD, 0.010 * S, 1, 2.5);
    for (let i = 0; i < slatCount; i++) {
        const px = (i - (slatCount - 1) * 0.5) * (L.stepW / slatCount);
        const slat = makeMesh(`duckboard_slat_${i + 1}`, slatGeo, matTimber);
        if (i === 0) markNamedPart(slat);
        slat.position.set(px, stepBaseY + 0.042 * S, stepCenterZ);
        slat.rotation.set((rand() - 0.5) * 0.025, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.02);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    if (hasTacticalKit) {
        const wireSpan = L.lineW * 0.84;
        const picketCount = Math.max(3, Math.round(wireSpan / (0.95 * S)) + 1);
        for (let i = 0; i < picketCount; i++) {
            const px = (i - (picketCount - 1) * 0.5) * (wireSpan / (picketCount - 1));
            const pz = evalArcZ(px) + 0.48 * S;
            makeStrutBetween(
                `wire_picket_a_${i + 1}`,
                [px - 0.08 * S, L.plinthH - 0.02 * S, pz - 0.10 * S],
                [px + 0.08 * S, L.plinthH + 0.44 * S, pz + 0.12 * S],
                0.018 * S,
                matSteel,
                { parent: animGroup, embed: 0.02 * S }
            );
            makeStrutBetween(
                `wire_picket_b_${i + 1}`,
                [px + 0.08 * S, L.plinthH - 0.02 * S, pz + 0.10 * S],
                [px - 0.08 * S, L.plinthH + 0.44 * S, pz - 0.12 * S],
                0.018 * S,
                matSteel,
                { parent: animGroup, embed: 0.02 * S }
            );
        }

        const coilPts = [];
        const coilSteps = 44;
        const coilTurns = 6.5;
        const rCoil = 0.14 * S;
        for (let i = 0; i <= coilSteps; i++) {
            const t = i / coilSteps;
            const cx = (t - 0.5) * wireSpan;
            const ang = t * Math.PI * 2 * coilTurns;
            const cz = evalArcZ(cx) + 0.48 * S + Math.cos(ang) * rCoil;
            const cy = L.plinthH + 0.24 * S + Math.sin(ang) * rCoil;
            coilPts.push([cx, cy, cz]);
        }
        const wireCoil = markNamedPart(makeMesh(
            'concertina_wire_coil',
            makeTaperedTube(coilPts, L.rWire, 48, 5, { profile: 'round' }),
            matSteel
        ));
        animGroup.add(wireCoil);

        const crateW = 0.54 * S;
        const crateH = 0.30 * S;
        const crateD = 0.34 * S;
        const crateX = -Math.min(L.plinthW * 0.5 - crateW * 0.65, L.lineW * 0.34);
        const crateZ = -0.46 * S;
        const crateY = stepBaseY + 0.056 * S + crateH * 0.5;
        const ammoCrate = markNamedPart(makeMesh(
            'tactical_ammo_crate',
            makeRecessedPanel(crateW, crateH, crateD, 0.045 * S, 0.025 * S, 0.012 * S, { upAxis: '+y' }),
            matCrate
        ));
        ammoCrate.position.set(crateX, crateY, crateZ);
        ammoCrate.rotation.y = 0.16;
        animGroup.add(ammoCrate);

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.09 * S, 0.028 * S, 0.008 * S, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const clasp = makeMesh(`ammo_crate_clasp_${sgn > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
            clasp.position.set(crateX + sgn * 0.14 * S, crateY + 0.04 * S, crateZ - crateD * 0.5 - 0.004 * S);
            clasp.rotation.y = 0.16;
            animGroup.add(clasp);
        }
        claspGeo.dispose();

        const crateDecalMat = makeCanvasDecal('mat_ammo_stencil_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6C25A';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(24, 24, w - 48, h - 48);
            ctx2d.fillStyle = '#E6C25A';
            ctx2d.font = 'bold 74px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('AMMO', w * 0.5, h * 0.38, w - 80);
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.fillText('SEC-04', w * 0.5, h * 0.68, w - 80);
        }, { width: 512, height: 256, roughness: 0.42, metalness: 0.10 });
        mountSurfaceDecal('ammo_crate_lid_decal', ammoCrate, crateDecalMat, [crateW * 0.72, crateD * 0.68], {
            face: '+y',
            surfaceOffset: 0.0045,
            parent: ammoCrate
        });

        const beaconX = Math.min(L.plinthW * 0.5 - 0.24 * S, L.lineW * 0.42);
        const beaconZ = -0.34 * S;
        const beaconBase = makeMesh(
            'beacon_base_plate',
            makeRoundedBox(0.24 * S, 0.06 * S, 0.24 * S, 0.016 * S, 1, 2.5),
            matSteel
        );
        beaconBase.position.set(beaconX, L.plinthH + 0.03 * S, beaconZ);
        animGroup.add(beaconBase);

        const poleTopY = L.wallTopY + 0.36 * S;
        makeStrutBetween(
            'beacon_pole',
            [beaconX, L.plinthH + 0.04 * S, beaconZ],
            [beaconX, poleTopY, beaconZ],
            0.026 * S,
            matSteel,
            { parent: animGroup, embed: 0.02 * S }
        );

        const beaconCollar = makeMesh(
            'beacon_housing_collar',
            makeRoundedBox(0.16 * S, 0.07 * S, 0.16 * S, 0.02 * S, 1, 2.5),
            matSteel
        );
        beaconCollar.position.set(beaconX, poleTopY + 0.02 * S, beaconZ);
        animGroup.add(beaconCollar);

        const beaconDomeGeo = makeLatheProfile([
            [0, 0],
            [L.rBeacon, 0],
            [L.rBeacon * 0.96, 0.08 * S],
            [L.rBeacon * 0.62, 0.13 * S],
            [0, 0.15 * S]
        ], 12);
        const beaconDome = markNamedPart(makeMesh('perimeter_beacon_dome', beaconDomeGeo, matBeacon, false));
        beaconDome.position.set(beaconX, poleTopY + 0.05 * S, beaconZ);
        animGroup.add(beaconDome);
        beaconDomeGeo.dispose();

        const beaconCap = makeMesh(
            'beacon_top_cap',
            makeRoundedBox(0.12 * S, 0.032 * S, 0.12 * S, 0.012 * S, 1, 2.5),
            matSteel
        );
        beaconCap.position.set(beaconX, poleTopY + 0.205 * S, beaconZ);
        animGroup.add(beaconCap);

        const plaqueW = 0.44 * S;
        const plaqueH = 0.26 * S;
        const plaqueX = -L.lineW * 0.26;
        const plaqueZ = evalArcZ(plaqueX) + L.bagD * 0.5 + 0.065 * S;
        const plaqueY = L.wallBaseY + L.rowStepY * 1.45;
        const sectorPlaque = markNamedPart(makeMesh(
            'sector_stencil_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.032 * S, 0.008 * S, 1, 2.6)),
            matSteel
        ));
        sectorPlaque.position.set(plaqueX, plaqueY, plaqueZ);
        sectorPlaque.rotation.y = evalArcYaw(plaqueX);
        animGroup.add(sectorPlaque);

        const plaqueDecalMat = makeCanvasDecal('mat_sector_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#2B313A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#E5A832';
            for (let k = -2; k < 10; k++) {
                ctx2d.beginPath();
                ctx2d.moveTo(k * 64, 0);
                ctx2d.lineTo(k * 64 + 32, 0);
                ctx2d.lineTo(k * 64 - 18, 52);
                ctx2d.lineTo(k * 64 - 50, 52);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#F2EFE9';
            ctx2d.font = 'bold 78px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('LINE 07', w * 0.5, h * 0.64, w - 60);
        }, { width: 512, height: 256, roughness: 0.36, metalness: 0.14 });
        mountSurfaceDecal('sector_plaque_face', sectorPlaque, plaqueDecalMat, [plaqueW * 0.88, plaqueH * 0.84], {
            face: '+z',
            surfaceOffset: 0.0045,
            parent: sectorPlaque
        });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_impact']
    });
    addSocket('roof_mount', animGroup, [0, L.wallTopY - L.rowStepY + 0.02 * S, evalArcZ(0)], [0, 0, 0], {
        accepts: ['weapon_ranged', 'prop_small', 'vfx_status']
    });
    addSocket('snap_left', animGroup, [-L.lineW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['prop_small']
    });
    addSocket('snap_right', animGroup, [L.lineW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(wallNodes, { name: 'col_sandbag_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinthNodes, { name: 'col_trench_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}