// Asset: poison_mortar_emplacement | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi armored stone-and-iron mortar bunker with 360-deg rotary turret, pressurized poison vat, and elevating hollow-bore mortar barrel.
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + vat rotor_pivot) | Sockets: turret_muzzle, vfx_exhaust, front_entry.

export const meta = {
    id: 'poison_mortar_emplacement',
    name: 'Poison Mortar Emplacement',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotary_artillery', 'toxic_emitter'],
    sceneTags: ['mortar', 'poison', 'turret', 'tower_defense', 'artillery', 'alchemical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'plague_brass', options: ['plague_brass', 'swamp_iron', 'alchemist_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelCaliber: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasBlastShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Plague Brass Battery', values: { colorway: 'plague_brass', accentColor: '', barrelCaliber: 1.0, hasBlastShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Field Mortar', values: { colorway: 'swamp_iron', accentColor: '', barrelCaliber: 0.85, hasBlastShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Siege Venom Howitzer', values: { colorway: 'alchemist_violet', accentColor: '', barrelCaliber: 1.2, hasBlastShield: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Toxic Barrage', values: { colorway: 'plague_brass', accentColor: '#76FF03', barrelCaliber: 1.05, hasBlastShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Swamp Battery', values: { colorway: 'swamp_iron', accentColor: '#FF9E2C', barrelCaliber: 1.1, hasBlastShield: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['acid_flask_ammo_crate', 'alchemical_sludge_barricade', 'plague_watchtower_base', 'venom_mortar_shell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['plague_brass', 'swamp_iron', 'alchemist_violet'], 'plague_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelCaliber = clamp(options.barrelCaliber, 0.85, 1.2, 1.0);
    const hasBlastShield = options.hasBlastShield !== undefined ? Boolean(options.hasBlastShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelCaliber, hasBlastShield, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        plague_brass: { stone: '#68717C', iron: '#363E47', brass: '#D4A24C', sandbag: '#9C8B6E', wood: '#7D5532', poison: '#69F042', beacon: '#FF9E2C' },
        swamp_iron: { stone: '#5B6660', iron: '#2F3835', brass: '#B89B5E', sandbag: '#827E66', wood: '#66482C', poison: '#3FE87F', beacon: '#FFB74D' },
        alchemist_violet: { stone: '#645F70', iron: '#343040', brass: '#D9AE59', sandbag: '#8D7D72', wood: '#6E4A36', poison: '#C64BFF', beacon: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.plague_brass;
    const poisonHex = resolveHex(accentColor, pal.poison);

    const L = strictLayout({
        S,
        barrelCaliber,
        hasBlastShield,
        rPlinth: 1.46 * S,
        plinthH: 0.24 * S,
        rStep: 1.18 * S,
        stepH: 0.14 * S,
        rBase: 0.98 * S,
        baseH: 0.72 * S,
        yawY: 1.08 * S,
        rDeck: 0.88 * S,
        deckH: 0.14 * S,
        trunnionHalfX: 0.34 * S * Math.min(1.12, 0.82 + 0.18 * barrelCaliber),
        trunnionLocalY: 0.56 * S,
        trunnionLocalZ: -0.04 * S,
        elevRad: 0.56,
        barrelLen: (1.28 + 0.16 * (barrelCaliber - 1.0)) * S,
        rBarrelBase: 0.27 * barrelCaliber * S,
        rBarrelMuzzle: 0.33 * barrelCaliber * S,
        recoilStroke: 0.18 * S,
        vatX: 0.58 * S,
        vatZ: -0.22 * S,
        rVat: 0.21 * Math.min(1.12, 0.88 + 0.12 * barrelCaliber) * S,
        vatH: 0.56 * S,
        vatBaseY: 0.13 * S,
        vatTopY: 0.71 * S,
        rValve: 0.15 * S
    });

    const matStone = makeMat('mat_mortar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_mortar_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matBrass = makeMat('mat_mortar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBrassSpin = makeMat('mat_mortar_brass_spin', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matSandbag = makeMat('mat_mortar_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_mortar_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matGlass = makeMat('mat_mortar_glass', 'glass_clear', {
        color: '#C8F7DC', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matPoison = makeMat('mat_mortar_poison', 'emissive_core', {
        color: poisonHex, roughness: 0.14, metalness: 0.06,
        emissive: poisonHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: poisonHex, dayEmissiveIntensity: 0.45,
        nightEmissive: poisonHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matPoison, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.18] });

    const matBeacon = makeMat('mat_mortar_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.14, metalness: 0.08,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.plague_brass;
        const g = rHex(applied.accentColor, p.poison);
        if (matByName.mat_mortar_stone) matByName.mat_mortar_stone.color.set(p.stone);
        if (matByName.mat_mortar_iron) matByName.mat_mortar_iron.color.set(p.iron);
        if (matByName.mat_mortar_brass) matByName.mat_mortar_brass.color.set(p.brass);
        if (matByName.mat_mortar_brass_spin) matByName.mat_mortar_brass_spin.color.set(p.brass);
        if (matByName.mat_mortar_sandbag) matByName.mat_mortar_sandbag.color.set(p.sandbag);
        if (matByName.mat_mortar_wood) matByName.mat_mortar_wood.color.set(p.wood);
        if (matByName.mat_mortar_poison) {
            matByName.mat_mortar_poison.color.set(g);
            setDayEmissive(matByName.mat_mortar_poison, g, 0.45);
            setNightEmissive(matByName.mat_mortar_poison, g, 1.65);
        }
        if (matByName.mat_mortar_beacon) {
            matByName.mat_mortar_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_mortar_beacon, p.beacon, 0.25);
            setNightEmissive(matByName.mat_mortar_beacon, p.beacon, 1.45);
        }
    });

    // 1. Primary Static Plinth & Tapered Bunker Base
    const plinthPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        plinthPts.push([Math.cos(ang) * L.rPlinth, Math.sin(ang) * L.rPlinth]);
    }
    const plinthGeo = makeBeveledExtrude(plinthPts, L.plinthH, 0.035 * S, { axis: 'y', cornerRadius: 0.06 * S, bevelSegments: 2 });
    const plinthMesh = markNamedPart(makeMesh('mortar_plinth_base', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const stepGeo = makeLatheProfile([
        [0, 0], [L.rStep, 0], [L.rStep, L.stepH * 0.72], [L.rStep - 0.05 * S, L.stepH], [0, L.stepH]
    ], 16);
    const stepMesh = makeMesh('mortar_plinth_step', stepGeo, matStone);
    stepMesh.position.set(0, L.plinthH - 0.015 * S, 0);
    animGroup.add(stepMesh);
    stepGeo.dispose();

    const baseDrumGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase * 0.94, L.baseH * 0.85], [L.rBase * 0.88, L.baseH], [0, L.baseH]
    ], 16);
    const baseDrum = markNamedPart(makeMesh('mortar_bunker_drum', baseDrumGeo, matIron));
    baseDrum.position.set(0, L.plinthH + L.stepH - 0.025 * S, 0);
    animGroup.add(baseDrum);
    baseDrumGeo.dispose();

    // Four diagonal armored buttresses & tie-down bolts (kept strictly below yawY - 0.06*S)
    const buttressPts = [[-0.22 * S, 0], [0.22 * S, 0], [0.16 * S, 0.52 * S], [-0.14 * S, 0.58 * S]];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.20 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 1 }));
    const boltGeo = makeRoundedBox(0.075 * S, 0.045 * S, 0.075 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const bx = Math.cos(ang) * (L.rBase + 0.06 * S);
        const bz = Math.sin(ang) * (L.rBase + 0.06 * S);
        const but = makeMesh(`mortar_buttress_${i + 1}`, buttressGeo, matStone);
        but.position.set(bx, L.plinthH + L.stepH - 0.03 * S, bz);
        but.rotation.y = -ang;
        animGroup.add(but);

        const bolt = makeMesh(`mortar_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * (L.rPlinth - 0.16 * S), L.plinthH + 0.018 * S, Math.sin(ang) * (L.rPlinth - 0.16 * S));
        bolt.rotation.y = -ang;
        animGroup.add(bolt);
    }
    buttressGeo.dispose();
    boltGeo.dispose();

    // Chunky defensive sandbags clamped cleanly inside plinth perimeter
    const bagGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.55, scaleY: 0.68, scaleZ: 0.85, seed: 17 });
    const bagAngles = [-0.55, -0.20, 0.20, 0.55, 2.35, 2.75];
    for (let i = 0; i < bagAngles.length; i++) {
        const a = bagAngles[i];
        const rad = L.rPlinth - 0.26 * S;
        const bag = makeMesh(`mortar_sandbag_${i + 1}`, bagGeo, matSandbag);
        bag.position.set(Math.sin(a) * rad, L.plinthH + 0.095 * S, Math.cos(a) * rad);
        bag.rotation.set((rand() - 0.5) * 0.08, a + (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.06);
        animGroup.add(bag);
    }
    bagGeo.dispose();

    // Front recessed service hatch + biohazard stencil decal
    const hatchGeo = makeRecessedPanel(0.46 * S, 0.42 * S, 0.14 * S, 0.055 * S, 0.08 * S, 0.015 * S);
    const hatchMesh = markNamedPart(makeMesh('mortar_front_hatch', hatchGeo, matIron));
    mountOnBounds(hatchMesh, baseDrum, '+z', 0.018 * S, [0, -0.02 * S, 0], animGroup);
    hatchGeo.dispose();

    const matBioDecal = makeCanvasDecal('mat_mortar_bio_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D2228';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = poisonHex;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = poisonHex;
        const cx = w * 0.5, cy = h * 0.44;
        for (let k = 0; k < 3; k++) {
            const ang = -Math.PI * 0.5 + k * (Math.PI * 2 / 3);
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * 44, cy + Math.sin(ang) * 44, 34, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1D2228';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 24, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('TOXIC', cx, h * 0.86, w * 0.78);
    }, { width: 256, height: 256, dayEmissive: poisonHex, dayEmissiveIntensity: 0.25, nightEmissive: poisonHex, nightEmissiveIntensity: 1.20 });
    mountSurfaceDecal('mortar_biohazard_decal', hatchMesh, matBioDecal, [0.31 * S, 0.27 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.08 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Rear exhaust cooling louvers for back_34 polish
    const louverGeo = makeRoundedBox(0.46 * S, 0.055 * S, 0.09 * S, 0.012 * S, 1, 2.5);
    for (let k = 0; k < 3; k++) {
        const lv = makeMesh(`mortar_rear_louver_${k + 1}`, louverGeo, matBrass);
        lv.position.set(0, L.plinthH + L.stepH + 0.16 * S + k * 0.14 * S, -(L.rBase - 0.01 * S));
        lv.rotation.x = 0.28;
        animGroup.add(lv);
    }
    louverGeo.dispose();

    // Asymmetric low-profile poison ammo crate on left-rear plinth (strictly below yawY - 0.10*S)
    const crateX = -0.94 * S, crateZ = 0.56 * S;
    const crateMesh = markNamedPart(makeMesh('mortar_ammo_crate', makeRecessedPanel(0.44 * S, 0.26 * S, 0.34 * S, 0.045 * S, 0.12 * S, 0.012 * S, { upAxis: '+y' }), matWood));
    crateMesh.position.set(crateX, L.plinthH + 0.12 * S, crateZ);
    crateMesh.rotation.y = 0.42;
    animGroup.add(crateMesh);

    const shellGeo = makeLatheProfile([
        [0, 0], [0.065 * S, 0], [0.072 * S, 0.14 * S], [0.052 * S, 0.22 * S], [0, 0.26 * S]
    ], 10);
    for (const dx of [-0.09 * S, 0.09 * S]) {
        const sh = makeMesh(`mortar_spare_shell_${dx > 0 ? 'l' : 'r'}`, shellGeo, matPoison, false);
        sh.position.set(crateX + dx * Math.cos(0.42), L.plinthH + 0.16 * S, crateZ - dx * Math.sin(0.42));
        sh.rotation.z = dx > 0 ? -0.14 : 0.10;
        animGroup.add(sh);
    }
    shellGeo.dispose();

    // 2. Rotary Turret Hierarchy (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot)
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rDeck + 0.04 * S, L.rDeck - 0.03 * S, 0.48), 0.09 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
    const slewRing = markNamedPart(makeMesh('mortar_slew_ring', slewGeo, matBrassSpin));
    slewRing.position.set(0, 0.02 * S, 0);
    turretYaw.add(slewRing);
    slewGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rDeck, 0], [L.rDeck, L.deckH * 0.72], [L.rDeck - 0.05 * S, L.deckH], [0, L.deckH]
    ], 18);
    const deckMesh = markNamedPart(makeMesh('mortar_turntable_deck', deckGeo, matIron));
    deckMesh.position.set(0, 0.04 * S, 0);
    turretYaw.add(deckMesh);
    deckGeo.dispose();

    // Twin U-shaped trunnion cheeks supporting the elevating mortar cradle
    const cheekPts = [[-0.28 * S, 0], [0.24 * S, 0], [0.16 * S, 0.56 * S], [-0.14 * S, 0.58 * S]];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.12 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2 }));
    const capGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.07 * S, 0.08 * S], [0, 0.08 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`mortar_trunnion_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matIron));
        cheek.position.set(sgn * L.trunnionHalfX, L.deckH + 0.01 * S, L.trunnionLocalZ);
        turretYaw.add(cheek);

        const cap = makeMesh(`mortar_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.trunnionHalfX + 0.06 * S), L.trunnionLocalY, L.trunnionLocalZ);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    // Pressurized Alchemical Poison Vat on +X side of turret deck
    const vatEndGeo = makeLatheProfile([[0, 0], [L.rVat + 0.03 * S, 0], [L.rVat + 0.03 * S, 0.07 * S], [L.rVat * 0.82, 0.11 * S], [0, 0.11 * S]], 14);
    const vatBase = makeMesh('mortar_vat_base', vatEndGeo, matBrass);
    vatBase.position.set(L.vatX, L.vatBaseY, L.vatZ);
    const vatCap = makeMesh('mortar_vat_cap', vatEndGeo, matBrass);
    vatCap.rotation.x = Math.PI;
    vatCap.position.set(L.vatX, L.vatTopY + 0.04 * S, L.vatZ);
    turretYaw.add(vatBase, vatCap);
    vatEndGeo.dispose();

    const liqGeo = makeLatheProfile([
        [0, 0], [L.rVat * 0.78, 0], [L.rVat * 0.80, L.vatH * 0.78], [L.rVat * 0.74, L.vatH * 0.84], [0, L.vatH * 0.84]
    ], 14);
    const vatLiquid = markNamedPart(makeMesh('mortar_vat_liquid', liqGeo, matPoison, false));
    vatLiquid.position.set(L.vatX, L.vatBaseY + 0.05 * S, L.vatZ);
    turretYaw.add(vatLiquid);
    liqGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, 0], [L.rVat, 0], [L.rVat, L.vatH], [0, L.vatH]
    ], 16);
    const vatGlass = markNamedPart(makeMesh('mortar_vat_glass', glassGeo, matGlass, false));
    vatGlass.position.set(L.vatX, L.vatBaseY + 0.04 * S, L.vatZ);
    turretYaw.add(vatGlass);
    glassGeo.dispose();

    for (let c = 0; c < 3; c++) {
        const ca = c * (Math.PI * 2 / 3) + 0.4;
        const px = L.vatX + Math.cos(ca) * (L.rVat + 0.015 * S);
        const pz = L.vatZ + Math.sin(ca) * (L.rVat + 0.015 * S);
        makeStrutBetween(`mortar_vat_cage_${c + 1}`, [px, L.vatBaseY + 0.04 * S, pz], [px, L.vatTopY, pz], 0.018 * S, matIron, { parent: turretYaw, embed: 0.02 * S });
    }

    // Circular pressure gauge mounted on vat front-side housing
    const gaugeBody = makeMesh('mortar_gauge_housing', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.055 * S], [0, 0.055 * S]], 14), matBrass);
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(L.vatX, L.vatBaseY + 0.30 * S, L.vatZ + L.rVat + 0.02 * S);
    turretYaw.add(gaugeBody);

    const matGauge = makeCanvasDecal('mat_mortar_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E1A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE8DF';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = poisonHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.85, -Math.PI * 0.15); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: poisonHex, dayEmissiveIntensity: 0.25, nightEmissive: poisonHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('mortar_pressure_gauge_face', gaugeBody, matGauge, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYaw
    });

    // Spinning agitator valve wheel on top of poison vat (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYaw, [L.vatX, L.vatTopY + 0.12 * S, L.vatZ], {
        role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const stemMesh = makeMesh('mortar_valve_stem', makeLatheProfile([[0, -0.10 * S], [0.032 * S, -0.10 * S], [0.032 * S, 0.02 * S], [0, 0.02 * S]], 10), matIron);
    rotorPivot.add(stemMesh);
    const rimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 16);
    rimGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('mortar_valve_rim', rimGeo, matBrassSpin));
    rimGeo.dispose();
    const spokeGeo = makeRoundedBox(L.rValve * 1.9, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    const sp1 = makeMesh('mortar_valve_spoke_1', spokeGeo, matIron);
    const sp2 = makeMesh('mortar_valve_spoke_2', spokeGeo, matIron);
    sp2.rotation.y = Math.PI * 0.5;
    rotorPivot.add(sp1, sp2);
    spokeGeo.dispose();

    // Flexible brass-ribbed poison feed hose from vat into mortar breech area
    const hosePts = [
        [L.vatX - L.rVat * 0.75, L.vatBaseY + 0.16 * S, L.vatZ + 0.04 * S],
        [L.vatX - 0.24 * S, L.vatBaseY + 0.26 * S, L.vatZ - 0.16 * S],
        [0.14 * S, L.trunnionLocalY - 0.16 * S, L.trunnionLocalZ - 0.28 * S],
        [0.02 * S, L.trunnionLocalY - 0.08 * S, L.trunnionLocalZ - 0.14 * S]
    ];
    const hoseMesh = makeMesh('mortar_poison_feed_hose', makeTaperedTube(hosePts, 0.042 * S, 14, 10), matBrass);
    turretYaw.add(hoseMesh);

    // Opposite-side warning beacon & counterbalance box (-X on turret deck)
    const cbBox = makeMesh('mortar_counterbalance_box', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.42 * S, 0.03 * S, 2, 2.5)), matIron);
    cbBox.position.set(-0.56 * S, L.deckH + 0.15 * S, -0.18 * S);
    turretYaw.add(cbBox);
    const bcnBase = makeMesh('mortar_beacon_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.055 * S, 0.06 * S], [0, 0.06 * S]], 10), matBrass);
    bcnBase.position.set(-0.56 * S, L.deckH + 0.26 * S, -0.26 * S);
    const bcnLens = makeMesh('mortar_beacon_lens', new THREE.SphereGeometry(0.058 * S, 10, 8), matBeacon, false);
    bcnLens.position.set(-0.56 * S, L.deckH + 0.34 * S, -0.26 * S);
    turretYaw.add(bcnBase, bcnLens);

    // Optional Armored Blast Shield & Booster Canister (hasBlastShield structure knob)
    if (L.hasBlastShield) {
        const shieldPts = [[-0.58 * S, 0], [0.58 * S, 0], [0.46 * S, 0.62 * S], [0.24 * S, 0.62 * S], [0.20 * S, 0.36 * S], [-0.20 * S, 0.36 * S], [-0.24 * S, 0.62 * S], [-0.46 * S, 0.62 * S]];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.075 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 1 }));
        const shieldMesh = markNamedPart(makeMesh('mortar_blast_shield', shieldGeo, matIron));
        shieldMesh.position.set(0, L.deckH + 0.02 * S, 0.48 * S);
        shieldMesh.rotation.x = -0.22;
        turretYaw.add(shieldMesh);
        shieldGeo.dispose();

        for (const sgn of [-1, 1]) {
            makeStrutBetween(`mortar_shield_brace_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.42 * S, L.deckH + 0.06 * S, 0.14 * S], [sgn * 0.42 * S, L.deckH + 0.34 * S, 0.44 * S], 0.028 * S, matBrass, { parent: turretYaw, embed: 0.02 * S });
        }

        const boostTank = makeMesh('mortar_booster_canister', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.34 * S], [0.06 * S, 0.39 * S], [0, 0.39 * S]], 12), matPoison, false);
        boostTank.position.set(-0.56 * S, L.deckH + 0.25 * S, 0.02 * S);
        const boostBand = makeMesh('mortar_booster_band', makeLatheProfile([[0.116 * S, 0.12 * S], [0.116 * S, 0.22 * S]], 12), matBrass);
        boostBand.position.set(-0.56 * S, L.deckH + 0.25 * S, 0.02 * S);
        turretYaw.add(boostTank, boostBand);
    }

    // 3. Elevating Mortar Cradle & Recoiling Barrel
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-50, 8] }
    }));
    const pitchOffset = makeOffsetGroup(barrelPitch, 'barrel_pitch_offset', { rot: [-L.elevRad, 0, 0] });

    const cradleW = Math.min(L.trunnionHalfX * 1.72, (L.rBarrelBase * 2 + 0.10 * S));
    const cradleMesh = markNamedPart(makeMesh('mortar_breech_cradle', bakeConvexEdgeHighlight(makeRoundedBox(cradleW, L.rBarrelBase * 1.85, 0.56 * S, 0.04 * S, 2, 2.5)), matIron));
    cradleMesh.position.set(0, -0.02 * S, -0.02 * S);
    pitchOffset.add(cradleMesh);

    const recCylGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.52 * S], [0.042 * S, 0.52 * S], [0.042 * S, 0.64 * S], [0, 0.64 * S]], 10);
    recCylGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const rc = makeMesh(`mortar_recoil_buffer_${sgn > 0 ? 'l' : 'r'}`, recCylGeo, matBrass);
        rc.position.set(sgn * (L.rBarrelBase + 0.04 * S), -0.08 * S, -0.14 * S);
        pitchOffset.add(rc);
    }
    recCylGeo.dispose();

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', pitchOffset, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], slideAxis: [0, 0, 1],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    // Watertight flared mortar tube with deep hollow bore & crowned muzzle
    const rB = L.rBarrelBase;
    const rM = L.rBarrelMuzzle;
    const bLen = L.barrelLen;
    const barrelGeo = makeLatheProfile([
        [0, -0.34 * S],
        [rB * 0.72, -0.34 * S],
        [rB * 1.06, -0.22 * S],
        [rB * 1.02, 0.20 * S],
        [rB * 0.90, bLen * 0.72],
        [rM * 1.08, bLen * 0.88],
        [rM * 1.12, bLen],
        [rM * 0.76, bLen],
        [rM * 0.68, bLen * 0.55],
        [0, bLen * 0.55]
    ], 18);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelMesh = markNamedPart(makeMesh('mortar_barrel_tube', barrelGeo, matIron));
    recoilPivot.add(barrelMesh);
    barrelGeo.dispose();

    // Brass reinforcing hoops along mortar tube
    for (const [hi, hz, hr] of [[1, 0.24 * S, rB * 1.03], [2, bLen * 0.86, rM * 1.13]]) {
        const hoopGeo = makeLatheProfile([[hr - 0.02 * S, -0.045 * S], [hr + 0.022 * S, -0.045 * S], [hr + 0.022 * S, 0.045 * S], [hr - 0.02 * S, 0.045 * S]], 16);
        hoopGeo.rotateX(Math.PI * 0.5);
        const hoop = makeMesh(`mortar_barrel_hoop_${hi}`, hoopGeo, matBrass);
        hoop.position.set(0, 0, hz);
        recoilPivot.add(hoop);
        hoopGeo.dispose();
    }

    // Glowing toxic charge core seated inside the hollow muzzle bore
    const coreGeo = new THREE.SphereGeometry(rM * 0.56, 12, 10);
    const muzzleCore = makeMesh('mortar_muzzle_toxic_core', coreGeo, matPoison, false);
    muzzleCore.position.set(0, 0, bLen * 0.64);
    recoilPivot.add(muzzleCore);
    coreGeo.dispose();

    // Top sight-glass injector tube along mortar spine
    const sightGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.44 * S], [0, 0.44 * S]], 10);
    sightGeo.rotateX(Math.PI * 0.5);
    const sightTube = makeMesh('mortar_injector_sight', sightGeo, matPoison, false);
    sightTube.position.set(0, rB * 1.02, 0.22 * S);
    recoilPivot.add(sightTube);
    sightGeo.dispose();

    // 4. Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, bLen], [0, 0, 0], { accepts: ['vfx_muzzle', 'projectile'] });
    addSocket('vfx_exhaust', turretYaw, [L.vatX, L.vatTopY + 0.16 * S, L.vatZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.06 * S], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinthMesh, stepMesh, baseDrum], { name: 'col_emplacement_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([deckMesh, vatGlass, cbBox], { name: 'col_turret_head', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([cradleMesh, barrelMesh], { name: 'col_mortar_barrel', type: 'capsule', axis: 'z', parentNode: pitchOffset, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}