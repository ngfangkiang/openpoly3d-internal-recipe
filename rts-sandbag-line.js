// Asset: rts_sandbag_line | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical RTS defensive sandbag fortification line with duckboard firing step,
// steel embrasure rest, barbed wire entanglement, ammo crate, and field beacon.

export const meta = {
    id: 'rts_sandbag_line',
    name: 'RTS Sandbag Line',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defensive_cover', 'modular_snap', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['rts', 'sandbag', 'barricade', 'fortification', 'military', 'tactical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'woodland_ops', options: ['woodland_ops', 'desert_outpost', 'winter_garrison'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lineLength: { type: 'number', group: 'proportion', default: 3.2, min: 2.4, max: 4.0, step: 0.4 },
        bagRows: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasBarbedWire: { type: 'boolean', group: 'structure', default: true },
        hasTacticalGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Woodland Frontline', values: { colorway: 'woodland_ops', accentColor: '', lineLength: 3.2, bagRows: 3, hasBarbedWire: true, hasTacticalGear: true, nightMode: false } },
        compact_min: { label: 'Light Cover Berm', values: { colorway: 'desert_outpost', accentColor: '', lineLength: 2.4, bagRows: 2, hasBarbedWire: false, hasTacticalGear: false, nightMode: false } },
        grand_max: { label: 'Heavy Fortified Line', values: { colorway: 'woodland_ops', accentColor: '', lineLength: 4.0, bagRows: 4, hasBarbedWire: true, hasTacticalGear: true, nightMode: false } },
        night_or_state: { label: 'Night Watch Perimeter', values: { colorway: 'winter_garrison', accentColor: '#FF9E2C', lineLength: 3.6, bagRows: 3, hasBarbedWire: true, hasTacticalGear: true, nightMode: true } },
        alt_silhouette: { label: 'Desert High Parapet', values: { colorway: 'desert_outpost', accentColor: '#00E5FF', lineLength: 3.2, bagRows: 4, hasBarbedWire: false, hasTacticalGear: true, nightMode: false } }
    },
    relatedAssets: ['rts_watchtower_bunker', 'rts_supply_depot', 'rts_anti_tank_hedgehog', 'rts_command_radar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['woodland_ops', 'desert_outpost', 'winter_garrison'], 'woodland_ops');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lineLength = clamp(options.lineLength, 2.4, 4.0, 3.2);
    const bagRows = clampInt(options.bagRows, 2, 4, 3);
    const hasBarbedWire = options.hasBarbedWire !== undefined ? Boolean(options.hasBarbedWire) : true;
    const hasTacticalGear = options.hasTacticalGear !== undefined ? Boolean(options.hasTacticalGear) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, lineLength, bagRows, hasBarbedWire, hasTacticalGear, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        woodland_ops: {
            burlapA: '#B89B6E', burlapB: '#9E8359', earth: '#6D5C49', rock: '#7A818A',
            wood: '#6E4C2E', ammo: '#4A6344', steel: '#464F59', brass: '#D4A24C', glow: '#FF9E2C'
        },
        desert_outpost: {
            burlapA: '#D9BE8F', burlapB: '#C4A574', earth: '#A88962', rock: '#9E8F7B',
            wood: '#7D5836', ammo: '#786B49', steel: '#52575E', brass: '#D9A952', glow: '#FF9E2C'
        },
        winter_garrison: {
            burlapA: '#C7C4B8', burlapB: '#AEB0A6', earth: '#7D868E', rock: '#9AA4AE',
            wood: '#5E4634', ammo: '#4C5E6B', steel: '#485460', brass: '#CFA04E', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.woodland_ops;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bagW = 0.56;
    const bagH = 0.24;
    const bagD = 0.36;
    const bagStepY = 0.205;
    const plinthH = 0.14;
    const wallBaseY = plinthH - 0.025;
    const crestY = wallBaseY + bagRows * bagStepY + 0.03;

    const L = strictLayout({
        lineLen: lineLength,
        halfLen: lineLength * 0.5,
        plinthW: lineLength + 0.54,
        plinthH,
        plinthD: hasBarbedWire ? 1.88 : 1.56,
        wallBaseY,
        wallZ: 0.04,
        arcBow: 0.12,
        bagW,
        bagH,
        bagD,
        bagStepY,
        bagRows,
        crestY,
        duckZ: -0.46,
        duckD: 0.54,
        wireZ: 0.64,
        smooth: roleProfile.smoothness || 2.35
    });

    const evalWallZ = (x) => {
        const u = Math.min(1, Math.abs(x) / Math.max(0.01, L.halfLen));
        return L.wallZ + L.arcBow * (1 - u * u);
    };
    const evalWallYaw = (x) => {
        const dx = 0.08;
        const z1 = evalWallZ(x - dx);
        const z2 = evalWallZ(x + dx);
        return -Math.atan2(z2 - z1, dx * 2);
    };

    const matBurlapA = makeMat('mat_sandbag_burlap_a', 'cloth_accent', {
        color: pal.burlapA, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket', weathering: 'subtle'
    });
    const matBurlapB = makeMat('mat_sandbag_burlap_b', 'cloth_accent', {
        color: pal.burlapB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matEarth = makeMat('mat_berm_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
    });
    const matRock = makeMat('mat_berm_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02
    });
    const matWood = makeMat('mat_revetment_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matAmmo = makeMat('mat_tactical_paint', 'secondary_trim', {
        color: pal.ammo, roughness: 0.46, metalness: 0.14, weathering: 'subtle'
    });
    const matSteel = makeMat('mat_fort_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_fort_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.woodland_ops;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sandbag_burlap_a) matByName.mat_sandbag_burlap_a.color.set(p.burlapA);
        if (matByName.mat_sandbag_burlap_b) matByName.mat_sandbag_burlap_b.color.set(p.burlapB);
        if (matByName.mat_berm_earth) matByName.mat_berm_earth.color.set(p.earth);
        if (matByName.mat_berm_rock) matByName.mat_berm_rock.color.set(p.rock);
        if (matByName.mat_revetment_wood) matByName.mat_revetment_wood.color.set(p.wood);
        if (matByName.mat_tactical_paint) matByName.mat_tactical_paint.color.set(p.ammo);
        if (matByName.mat_fort_steel) matByName.mat_fort_steel.color.set(p.steel);
        if (matByName.mat_beacon_glow) {
            matByName.mat_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_beacon_glow, g, 0.22);
            setNightEmissive(matByName.mat_beacon_glow, g, 1.55);
        }
    });

    // 1. Primary Earth Berm Plinth & Rear Duckboard Firing Step
    const plinth = markNamedPart(makeMesh(
        'sandbag_berm_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06, 2, 2.3, 0.94),
        matEarth
    ));
    plinth.position.set(0, L.plinthH * 0.5, hasBarbedWire ? 0.06 : -0.04);
    animGroup.add(plinth);

    const railW = L.lineLen - 0.24;
    const railGeo = makeRoundedBox(railW, 0.055, 0.075, 0.014, 1, 2.5);
    for (const [ri, rz] of [[1, L.duckZ - 0.16], [2, L.duckZ + 0.16]]) {
        const rail = makeMesh(`duckboard_rail_${ri}`, railGeo, matWood);
        rail.position.set(0, L.plinthH + 0.012, rz);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const slatCount = Math.max(5, Math.round(railW / 0.34));
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.036, L.duckD, 0.01, 1, 2.5));
    for (let i = 0; i < slatCount; i++) {
        const u = slatCount === 1 ? 0.5 : i / (slatCount - 1);
        const sx = -railW * 0.44 + u * railW * 0.88;
        const slat = makeMesh(`duckboard_slat_${i + 1}`, slatGeo, matWood);
        slat.position.set(sx, L.plinthH + 0.046, L.duckZ);
        slat.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const rockGeo = makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.1 });
    const rockSlots = [
        [-L.halfLen * 0.78, 0.36],
        [-L.halfLen * 0.24, 0.44],
        [L.halfLen * 0.28, 0.42],
        [L.halfLen * 0.80, 0.34]
    ];
    for (const [idx, [rx, rz]] of rockSlots.entries()) {
        const rock = makeMesh(`berm_rock_${idx + 1}`, rockGeo, matRock);
        rock.position.set(rx, L.plinthH + 0.02, rz);
        rock.rotation.y = rand() * Math.PI * 2;
        animGroup.add(rock);
    }
    rockGeo.dispose();

    // 2. Primary Staggered Plump Vinyl Sandbag Courses
    const bagGeo = makeRoundedBox(L.bagW, L.bagH, L.bagD, 0.10, 2, 2.18);
    const earGeo = makeRoundedBox(0.085, 0.09, 0.14, 0.032, 1, 2.2);
    const baseCount = Math.max(4, Math.round(L.lineLen / 0.52));

    let bagIdx = 0;
    for (let row = 0; row < L.bagRows; row++) {
        const isOdd = row % 2 === 1;
        const count = isOdd ? baseCount - 1 : baseCount;
        const rowSpan = isOdd ? (L.lineLen - L.bagW * 0.92) : (L.lineLen - L.bagW * 0.12);
        const yPos = L.wallBaseY + L.bagH * 0.5 + row * L.bagStepY;
        const isTopRow = row === L.bagRows - 1;

        for (let i = 0; i < count; i++) {
            const u = count === 1 ? 0.5 : i / (count - 1);
            const bx = -rowSpan * 0.5 + u * rowSpan;

            // Leave a clean tactical firing notch in the center of the top row when bagRows >= 3
            if (isTopRow && L.bagRows >= 3 && Math.abs(bx) < 0.28) continue;

            bagIdx += 1;
            const bz = evalWallZ(bx) + (rand() - 0.5) * 0.025;
            const yaw = evalWallYaw(bx) + (rand() - 0.5) * 0.06;
            const matBag = ((row + i) % 3 === 1) ? matBurlapB : matBurlapA;

            const bag = makeMesh(`sandbag_r${row + 1}_${bagIdx}`, bagGeo, matBag);
            bag.position.set(bx, yPos, bz);
            bag.rotation.set((rand() - 0.5) * 0.04, yaw, (rand() - 0.5) * 0.05);
            animGroup.add(bag);

            if (isTopRow && (i === 0 || i === count - 1)) {
                const sgn = i === 0 ? -1 : 1;
                const ear = makeMesh(`sandbag_ear_${bagIdx}`, earGeo, matBag);
                ear.position.set(bx + sgn * (L.bagW * 0.48), yPos + 0.01, bz);
                ear.rotation.set(0, yaw, sgn * 0.25);
                animGroup.add(ear);
            }
        }
    }
    bagGeo.dispose();
    earGeo.dispose();

    // 3. Secondary Timber Revetment Stakes & Rear Ledger Beam
    const stakeH = L.bagRows * L.bagStepY + 0.16;
    const rStake = 0.042;
    const stakeGeo = makeLatheProfile([
        [0, 0],
        [rStake * 1.12, 0.02],
        [rStake, stakeH - 0.08],
        [rStake * 0.65, stakeH - 0.02],
        [0, stakeH]
    ], 8);

    const stakeFracs = [-0.45, -0.18, 0.18, 0.45];
    for (const [si, frac] of stakeFracs.entries()) {
        const sx = frac * L.lineLen;
        const szRear = evalWallZ(sx) - L.bagD * 0.5 - 0.025;
        const stakeRear = makeMesh(`revetment_stake_rear_${si + 1}`, stakeGeo, matWood);
        stakeRear.position.set(sx, L.wallBaseY - 0.02, szRear);
        stakeRear.rotation.x = 0.05;
        animGroup.add(stakeRear);

        if (si === 0 || si === stakeFracs.length - 1) {
            const szFront = evalWallZ(sx) + L.bagD * 0.5 + 0.02;
            const stakeFront = makeMesh(`revetment_stake_front_${si + 1}`, stakeGeo, matWood);
            stakeFront.position.set(sx, L.wallBaseY - 0.02, szFront);
            stakeFront.rotation.x = -0.06;
            animGroup.add(stakeFront);
        }
    }
    stakeGeo.dispose();

    const ledgerY = L.wallBaseY + Math.min(0.46, stakeH * 0.62);
    makeStrutBetween(
        'revetment_ledger_l',
        [-L.halfLen * 0.90, ledgerY, evalWallZ(-L.halfLen * 0.90) - L.bagD * 0.5 - 0.03],
        [0, ledgerY, evalWallZ(0) - L.bagD * 0.5 - 0.03],
        0.032, matWood, { parent: animGroup, embed: 0.02 }
    );
    makeStrutBetween(
        'revetment_ledger_r',
        [0, ledgerY, evalWallZ(0) - L.bagD * 0.5 - 0.03],
        [L.halfLen * 0.90, ledgerY, evalWallZ(L.halfLen * 0.90) - L.bagD * 0.5 - 0.03],
        0.032, matWood, { parent: animGroup, embed: 0.02 }
    );

    // 4. Center Steel Firing Embrasure Plate & Cheek Shields
    const embY = L.bagRows >= 3 ? (L.wallBaseY + (L.bagRows - 1) * L.bagStepY + 0.02) : (L.crestY - 0.02);
    const embZ = evalWallZ(0);
    const embBase = markNamedPart(makeMesh(
        'embrasure_rest_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68, 0.065, 0.42, 0.016, 2, 2.55)),
        matSteel
    ));
    embBase.position.set(0, embY, embZ);
    animGroup.add(embBase);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.22, 0.36, 0.014, 1, 2.55));
    const rRivet = 0.018;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`embrasure_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matAmmo);
        cheek.position.set(sgn * 0.31, embY + 0.11, embZ + 0.02);
        cheek.rotation.z = -sgn * 0.10;
        animGroup.add(cheek);

        for (const dz of [-0.10, 0.10]) {
            const riv = makeMesh(`embrasure_rivet_${sgn > 0 ? 'l' : 'r'}_${dz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
            riv.position.set(sgn * 0.34, embY + 0.12, embZ + 0.02 + dz);
            animGroup.add(riv);
        }
    }
    cheekGeo.dispose();
    rivetGeo.dispose();

    // 5. Optional Front Barbed Wire Entanglement
    if (hasBarbedWire) {
        const wireSpan = L.lineLen - 0.36;
        const postCount = Math.max(3, Math.round(wireSpan / 0.95) + 1);
        for (let i = 0; i < postCount; i++) {
            const u = postCount === 1 ? 0.5 : i / (postCount - 1);
            const px = -wireSpan * 0.5 + u * wireSpan;
            const pz = L.wireZ;
            makeStrutBetween(`wire_xpost_a_${i + 1}`, [px, L.plinthH - 0.02, pz - 0.11], [px, L.plinthH + 0.38, pz + 0.11], 0.018, matSteel, { parent: animGroup, embed: 0.02 });
            makeStrutBetween(`wire_xpost_b_${i + 1}`, [px, L.plinthH - 0.02, pz + 0.11], [px, L.plinthH + 0.38, pz - 0.11], 0.018, matSteel, { parent: animGroup, embed: 0.02 });
        }

        const rCoil = 0.125;
        const coilPts = [];
        const loops = Math.round(wireSpan * 2.8);
        const samples = 44;
        for (let s = 0; s <= samples; s++) {
            const t = s / samples;
            const ang = t * loops * Math.PI * 2;
            const cx = -wireSpan * 0.49 + t * wireSpan * 0.98;
            const cy = L.plinthH + 0.19 + Math.sin(ang) * rCoil;
            const cz = L.wireZ + Math.cos(ang) * rCoil;
            coilPts.push([cx, cy, cz]);
        }
        const coilMesh = markNamedPart(makeMesh(
            'barbed_wire_coil',
            makeTaperedTube(coilPts, 0.014, 48, 5, { profile: 'round' }),
            matSteel
        ));
        animGroup.add(coilMesh);
    }

    // 6. Optional Hero Asymmetric Tactical Gear (Ammo Crate, Field Beacon, Sector Plaque, Shovel)
    if (hasTacticalGear) {
        // Left-rear Ammo Crate seated on duckboard
        const crateX = L.halfLen * 0.56;
        const crateZ = L.duckZ;
        const crateBaseY = L.plinthH + 0.06;
        const crateBody = markNamedPart(makeMesh(
            'tactical_ammo_crate',
            makeRecessedPanel(0.46, 0.28, 0.30, 0.04, 0.03, 0.012, { upAxis: '+z' }),
            matAmmo
        ));
        crateBody.position.set(crateX, crateBaseY + 0.14, crateZ);
        crateBody.rotation.y = -0.18;
        animGroup.add(crateBody);

        const crateLid = makeMesh(
            'tactical_ammo_lid',
            bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.065, 0.33, 0.014, 2, 2.5)),
            matAmmo
        );
        crateLid.position.set(crateX, crateBaseY + 0.30, crateZ);
        crateLid.rotation.y = -0.18;
        animGroup.add(crateLid);

        const claspGeo = makeRoundedBox(0.055, 0.075, 0.03, 0.008, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const dx = sgn * 0.14;
            const c = makeMesh(`ammo_clasp_${sgn > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
            c.position.set(crateX + dx * Math.cos(-0.18) - 0.16 * Math.sin(-0.18), crateBaseY + 0.25, crateZ - dx * Math.sin(-0.18) - 0.16 * Math.cos(-0.18));
            c.rotation.y = -0.18;
            animGroup.add(c);
        }
        claspGeo.dispose();

        const ammoDecalMat = makeCanvasDecal('mat_ammo_stencil', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.ammo;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#F2C94C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(24, 24, w - 48, h - 48);
            ctx2d.fillStyle = '#F2C94C';
            ctx2d.font = 'bold 88px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('AMMO', w * 0.5, h * 0.38, w - 80);
            ctx2d.font = 'bold 62px monospace';
            ctx2d.fillText('7.62 MM', w * 0.5, h * 0.68, w - 80);
        }, { width: 512, height: 256, roughness: 0.44, metalness: 0.08 });
        mountSurfaceDecal('ammo_lid_stencil', crateLid, ammoDecalMat, [0.36, 0.20], {
            face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        // Right-rear Field Tactical Beacon Lantern Post
        const bX = -L.halfLen * 0.64;
        const bZ = L.duckZ + 0.04;
        const bTopY = L.crestY + 0.42;
        makeStrutBetween('beacon_mast', [bX, L.plinthH - 0.02, bZ], [bX, bTopY, bZ], [0.032, 0.024], matSteel, { parent: animGroup, embed: 0.02 });

        const beaconBase = makeMesh('beacon_collar', makeRoundedBox(0.16, 0.07, 0.16, 0.02, 1, 2.5), matBrass);
        beaconBase.position.set(bX, bTopY, bZ);
        const rLens = 0.068;
        const beaconLens = markNamedPart(makeMesh(
            'beacon_lens',
            makeLatheProfile([[0, 0], [rLens, 0.015], [rLens, 0.14], [rLens * 0.8, 0.16], [0, 0.16]], 12),
            matGlow, false
        ));
        beaconLens.position.set(bX, bTopY + 0.03, bZ);
        const beaconCap = makeMesh('beacon_cap', makeRoundedBox(0.18, 0.055, 0.18, 0.022, 1, 2.4), matSteel);
        beaconCap.position.set(bX, bTopY + 0.20, bZ);
        animGroup.add(beaconBase, beaconLens, beaconCap);

        // Front-left Sector Designation Plaque mounted cleanly above wire line
        const pX = L.halfLen * 0.52;
        const pZ = evalWallZ(pX) + L.bagD * 0.5 + 0.05;
        const pY = L.wallBaseY + Math.min(0.42, L.bagRows * L.bagStepY * 0.62);
        makeStrutBetween('sector_plaque_post', [pX, L.plinthH - 0.02, pZ - 0.03], [pX, pY + 0.10, pZ - 0.03], 0.022, matSteel, { parent: animGroup, embed: 0.02 });
        const plaque = markNamedPart(makeMesh(
            'sector_plaque_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.26, 0.045, 0.012, 1, 2.55)),
            matSteel
        ));
        plaque.position.set(pX, pY, pZ);
        plaque.rotation.y = evalWallYaw(pX);
        animGroup.add(plaque);

        const sectorDecalMat = makeCanvasDecal('mat_sector_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#2B323A';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#F2B830';
            ctx2d.fillRect(0, 0, w, 46);
            ctx2d.fillStyle = '#1E2329';
            for (let k = -1; k < 8; k++) {
                ctx2d.beginPath();
                ctx2d.moveTo(k * 76, 0);
                ctx2d.lineTo(k * 76 + 34, 0);
                ctx2d.lineTo(k * 76 + 10, 46);
                ctx2d.lineTo(k * 76 - 24, 46);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#F4EFE4';
            ctx2d.font = 'bold 104px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('SEC-04', w * 0.5, h * 0.62, w - 56);
        }, { width: 512, height: 320, roughness: 0.40, metalness: 0.12 });
        mountSurfaceDecal('sector_plaque_face', plaque, sectorDecalMat, [0.36, 0.21], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        // Leaning Entrenching Shovel against rear-center stake
        const shX = -0.34;
        const shZBase = L.duckZ + 0.14;
        const shZTop = evalWallZ(shX) - L.bagD * 0.5 - 0.03;
        makeStrutBetween('entrenching_shovel_handle', [shX, L.plinthH + 0.16, shZBase], [shX - 0.08, L.crestY - 0.06, shZTop], 0.018, matWood, { parent: animGroup, embed: 0.02 });
        const shovelBlade = makeMesh('entrenching_shovel_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.21, 0.024, 0.01, 1, 2.4, 0.82)), matSteel);
        shovelBlade.position.set(shX, L.plinthH + 0.14, shZBase);
        shovelBlade.rotation.set(-0.36, 0.12, -0.10);
        animGroup.add(shovelBlade);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.10], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('snap_left', animGroup, [-L.halfLen, 0, L.wallZ], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [L.halfLen, 0, L.wallZ], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('mount_point_1', animGroup, [0, embY + 0.04, embZ], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_sandbag_line_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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