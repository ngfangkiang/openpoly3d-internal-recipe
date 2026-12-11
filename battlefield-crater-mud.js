// Asset: battlefield_crater_mud | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi mud crater diorama with pooled rainwater, rim berms, trench debris, and optional smoldering shell.

export const meta = {
    id: 'battlefield_crater_mud',
    name: 'Battlefield Mud Crater',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_scatter', 'cover_rim', 'puddle_surface', 'night_embers'],
    sceneTags: ['battlefield', 'crater', 'mud', 'puddle', 'trench', 'debris', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'wet_clay', options: ['wet_clay', 'scorched_ash', 'trench_peat'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        craterDiameter: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.3 },
        hasTrenchDebris: { type: 'boolean', group: 'structure', default: true },
        hasSmolderingShell: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Muddy Shell Crater',
            values: { colorway: 'wet_clay', accentColor: '', craterDiameter: 2.8, hasTrenchDebris: true, hasSmolderingShell: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Fresh Mortar Pit',
            values: { colorway: 'wet_clay', accentColor: '', craterDiameter: 2.2, hasTrenchDebris: false, hasSmolderingShell: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Artillery Basin',
            values: { colorway: 'scorched_ash', accentColor: '', craterDiameter: 3.4, hasTrenchDebris: true, hasSmolderingShell: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Smoldering Night Impact',
            values: { colorway: 'scorched_ash', accentColor: '#FF6B2C', craterDiameter: 3.1, hasTrenchDebris: false, hasSmolderingShell: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Flooded Trench Rim',
            values: { colorway: 'trench_peat', accentColor: '#D4A24C', craterDiameter: 2.5, hasTrenchDebris: true, hasSmolderingShell: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['trench_sandbag_wall', 'barbed_wire_barricade', 'muddy_duckboard_walkway', 'military_ammo_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeSmoothBlob, makeTaperedTube, makeFaceted, makeStrutBetween,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['wet_clay', 'scorched_ash', 'trench_peat'], 'wet_clay');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const craterDiameter = clamp(options.craterDiameter, 2.2, 3.4, 2.8);
    const hasTrenchDebris = options.hasTrenchDebris !== undefined ? Boolean(options.hasTrenchDebris) : true;
    const hasSmolderingShell = options.hasSmolderingShell !== undefined ? Boolean(options.hasSmolderingShell) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, craterDiameter, hasTrenchDebris, hasSmolderingShell, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        wet_clay: {
            dryEarth: '#7C5D44', wetMud: '#4B3524', puddle: '#3C3426', rock: '#696E75',
            wood: '#7E5A3B', sandbag: '#B5A17D', iron: '#3F464F', brass: '#D4A24C',
            grassBase: '#4B5E32', grassTip: '#758A4A', ember: '#FF6E2C'
        },
        scorched_ash: {
            dryEarth: '#5C5550', wetMud: '#36302B', puddle: '#2B2B29', rock: '#52565E',
            wood: '#5A4433', sandbag: '#9B8F78', iron: '#353A42', brass: '#C99642',
            grassBase: '#4D5236', grassTip: '#76784B', ember: '#FF5A1F'
        },
        trench_peat: {
            dryEarth: '#63533C', wetMud: '#382B1D', puddle: '#2E3B30', rock: '#636B69',
            wood: '#6E4F32', sandbag: '#A79976', iron: '#3E4749', brass: '#CFA049',
            grassBase: '#3F6338', grassTip: '#68914B', ember: '#FF8C2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.wet_clay;
    const emberHex = resolveHex(accentColor, pal.ember);

    const rOuter = craterDiameter * 0.5 * S;
    const L = strictLayout({
        S,
        rOuter,
        rRim: rOuter * 0.68,
        rInnerSlope: rOuter * 0.48,
        rBasin: rOuter * 0.36,
        rPuddle: rOuter * 0.42,
        rimH: 0.40 * S,
        basinY: 0.08 * S,
        puddleY: 0.145 * S,
        rShell: 0.125 * S,
        shellLen: 0.68 * S,
        hasTrenchDebris: hasTrenchDebris ? 1 : 0,
        hasSmolderingShell: hasSmolderingShell ? 1 : 0
    });

    const matDryEarth = makeMat('mat_crater_dry_earth', 'stone_mineral', {
        color: pal.dryEarth, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm'
    });
    const matWetMud = makeMat('mat_crater_wet_mud', 'primary_surface', {
        color: pal.wetMud, roughness: 0.42, metalness: 0.04, clearcoat: 0.36, clearcoatRoughness: 0.26, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matPuddle = makeMat('mat_crater_puddle', 'glass_clear', {
        color: pal.puddle, roughness: 0.10, metalness: 0.14, clearcoat: 0.88, clearcoatRoughness: 0.08, surfaceFinish: 'glossy'
    });
    const matRock = makeMat('mat_crater_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matWood = makeMat('mat_crater_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matSandbag = makeMat('mat_crater_sandbag', 'cloth_accent', {
        color: pal.sandbag, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matIron = makeMat('mat_crater_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_crater_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', { baseColor: pal.grassBase, tipColor: pal.grassTip, seed: 31 });
    const matGrass = makeMat('mat_crater_grass', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.82, metalness: 0.02, aoBottom: 0.48
    });
    const matEmber = makeMat('mat_crater_ember', 'emissive_core', {
        color: emberHex, roughness: 0.22, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.26,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.26,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const hazardDecalMat = makeCanvasDecal('mat_crater_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B4248';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 32, 0);
            ctx2d.lineTo(i - 20, 72);
            ctx2d.lineTo(i - 52, 72);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#2B3036';
        ctx2d.fillRect(28, 92, w - 56, h - 120);
        ctx2d.strokeStyle = '#E5B95C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(36, 100, w - 72, h - 136);
        ctx2d.fillStyle = '#F2E6C9';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('DANGER', w * 0.5, h * 0.42, w - 110);
        ctx2d.fillStyle = '#E5B95C';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('UXO // 04', w * 0.5, h * 0.68, w - 110);
    }, { width: 512, height: 384, roughness: 0.48, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.wet_clay;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_crater_dry_earth) matByName.mat_crater_dry_earth.color.set(p.dryEarth);
        if (matByName.mat_crater_wet_mud) matByName.mat_crater_wet_mud.color.set(p.wetMud);
        if (matByName.mat_crater_puddle) matByName.mat_crater_puddle.color.set(p.puddle);
        if (matByName.mat_crater_rock) matByName.mat_crater_rock.color.set(p.rock);
        if (matByName.mat_crater_wood) matByName.mat_crater_wood.color.set(p.wood);
        if (matByName.mat_crater_sandbag) matByName.mat_crater_sandbag.color.set(p.sandbag);
        if (matByName.mat_crater_iron) matByName.mat_crater_iron.color.set(p.iron);
        if (matByName.mat_crater_brass) matByName.mat_crater_brass.color.set(p.brass);
        if (matByName.mat_crater_ember) {
            matByName.mat_crater_ember.color.set(eHex);
            setDayEmissive(matByName.mat_crater_ember, eHex, 0.26);
            setNightEmissive(matByName.mat_crater_ember, eHex, 1.65);
        }
    });

    // Primary: Watertight sculpted mud crater bowl & blast apron
    const bowlProfile = [
        [0, 0],
        [L.rOuter * 0.96, 0],
        [L.rOuter, 0.045 * S],
        [L.rOuter * 0.90, 0.14 * S],
        [L.rOuter * 0.78, L.rimH * 0.78],
        [L.rRim, L.rimH],
        [L.rRim * 0.87, L.rimH * 0.92],
        [L.rInnerSlope * 1.04, L.rimH * 0.44],
        [L.rBasin, L.basinY],
        [0, L.basinY]
    ];
    const craterBowl = markNamedPart(makeMesh('crater_bowl_main', makeLatheProfile(bowlProfile, 28), matDryEarth));
    animGroup.add(craterBowl);

    // Glossy wet-mud inner slope liner stepped +0.014*S above bowl floor
    const wetCollarProfile = [
        [0, L.basinY + 0.012 * S],
        [L.rBasin * 0.96, L.basinY + 0.014 * S],
        [L.rInnerSlope * 1.10, L.rimH * 0.56],
        [L.rRim * 0.84, L.rimH * 0.86],
        [L.rRim * 0.78, L.rimH * 0.78],
        [L.rInnerSlope * 0.96, L.rimH * 0.36],
        [L.rBasin * 0.88, L.basinY + 0.032 * S],
        [0, L.basinY + 0.028 * S]
    ];
    const wetCollar = markNamedPart(makeMesh('crater_wet_collar', makeLatheProfile(wetCollarProfile, 24), matWetMud));
    animGroup.add(wetCollar);

    // Pooled rainwater puddle disk with subtle concentric wave ridge
    const puddleProfile = [
        [0, L.basinY + 0.035 * S],
        [L.rPuddle * 0.96, L.basinY + 0.038 * S],
        [L.rPuddle, L.puddleY - 0.008 * S],
        [L.rPuddle * 0.86, L.puddleY],
        [L.rPuddle * 0.56, L.puddleY + 0.007 * S],
        [L.rPuddle * 0.28, L.puddleY - 0.003 * S],
        [0, L.puddleY + 0.004 * S]
    ];
    const puddleMesh = markNamedPart(makeMesh('crater_mud_puddle', makeLatheProfile(puddleProfile, 24), matPuddle));
    animGroup.add(puddleMesh);

    // Sculpted rim berm clods (asymmetric buildup on rear-left -X/-Z for hero silhouette)
    const rimClodGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.3, scaleX: 1.45, scaleY: 0.68, scaleZ: 1.05, seed: 11 });
    for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2 + (rand() - 0.5) * 0.22;
        const isRearLeft = Math.sin(ang) < -0.15 || Math.cos(ang) < -0.25;
        const radial = L.rRim * (0.94 + (rand() - 0.5) * 0.12);
        const sx = (isRearLeft ? 1.18 : 0.92) + rand() * 0.22;
        const sy = (isRearLeft ? 1.28 : 0.86) + rand() * 0.24;
        const sz = 0.95 + rand() * 0.22;
        const matUse = i % 3 === 0 ? matWetMud : matDryEarth;
        const clod = makeMesh(`crater_rim_clod_${i + 1}`, rimClodGeo, matUse);
        clod.scale.set(sx, sy, sz);
        clod.position.set(Math.cos(ang) * radial, L.rimH * (isRearLeft ? 0.86 : 0.74), Math.sin(ang) * radial);
        clod.rotation.set((rand() - 0.5) * 0.18, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.16);
        animGroup.add(clod);
    }
    rimClodGeo.dispose();

    // Wet mud islets emerging from the rainwater puddle
    const isletGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.12, seed: 19 });
    for (const [idx, ix, iz, isc] of [
        [1, -L.rPuddle * 0.52, L.rPuddle * 0.28, 1.05],
        [2, L.rPuddle * 0.46, -L.rPuddle * 0.34, 0.88],
        [3, -L.rPuddle * 0.18, -L.rPuddle * 0.56, 0.82]
    ]) {
        const islet = makeMesh(`crater_puddle_islet_${idx}`, isletGeo, matWetMud);
        islet.scale.set(isc, 1.0, isc * 0.92);
        islet.position.set(ix, L.puddleY - 0.015 * S, iz);
        islet.rotation.y = rand() * Math.PI * 2;
        animGroup.add(islet);
    }
    isletGeo.dispose();

    // Outer blasted mud splatters & faceted rocks (grounded y >= 0)
    const mudSplatterGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.3, scaleY: 0.52, scaleZ: 1.05, seed: 23 });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.34;
        const dist = L.rOuter * (0.84 + rand() * 0.10);
        const clod = makeMesh(`mud_clod_${i + 1}`, mudSplatterGeo, i % 2 === 0 ? matWetMud : matDryEarth);
        clod.position.set(Math.cos(ang) * dist, 0.075 * S, Math.sin(ang) * dist);
        clod.rotation.set(0, ang, (rand() - 0.5) * 0.12);
        animGroup.add(clod);
    }
    mudSplatterGeo.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.15 * S, { wSeg: 7, hSeg: 6, amp: 0.22, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.0, seed: 37 })), 0.14);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.62;
        const dist = L.rRim * (i % 2 === 0 ? 1.14 : 0.86);
        const rk = makeMesh(`blast_rock_${i + 1}`, rockGeo, matRock);
        const sc = 0.72 + rand() * 0.52;
        rk.scale.set(sc, sc * 0.85, sc * 0.95);
        rk.position.set(Math.cos(ang) * dist, (i % 2 === 0 ? 0.18 : 0.26) * S, Math.sin(ang) * dist);
        rk.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI * 2, (rand() - 0.5) * 0.35);
        animGroup.add(rk);
    }
    rockGeo.dispose();

    // Displaced mud ruts along the outer skirt
    const rutGeo = makeRoundedBox(0.36 * S, 0.08 * S, 0.14 * S, 0.03 * S, 2, 2.3);
    for (const [ri, angDeg] of [[1, 22], [2, 148], [3, 275]]) {
        const ang = (angDeg * Math.PI) / 180;
        const dist = L.rOuter * 0.86;
        const rut = makeMesh(`mud_rut_${ri}`, rutGeo, matWetMud);
        rut.position.set(Math.cos(ang) * dist, 0.055 * S, Math.sin(ang) * dist);
        rut.rotation.set(0.08, -ang, 0);
        animGroup.add(rut);
    }
    rutGeo.dispose();

    // Scorched battlefield grass tufts embedded into dry outer rim
    for (const [ti, angDeg] of [[1, 68], [2, 198], [3, 312]]) {
        const ang = (angDeg * Math.PI) / 180;
        const dist = L.rOuter * 0.83;
        const tuft = makeGroundFoliageClump(`trench_tuft_${ti}`, matGrass, { blades: 6, width: 0.30 * S, height: 0.24 * S, tiltDeg: 26 });
        tuft.position.set(Math.cos(ang) * dist, 0.11 * S, Math.sin(ang) * dist);
        tuft.rotation.y = ang;
        animGroup.add(tuft);
    }

    // Structure Option 1: Trench debris (duckboard ramp, burst sandbags, barbed-wire stakes, UXO hazard plate, spent casings)
    if (hasTrenchDebris) {
        // Collapsed timber duckboard leading down front-right (+X, +Z) slope
        const duckGroup = K.makeGroup('duckboard_assembly');
        duckGroup.position.set(L.rRim * 0.62, L.rimH * 0.64, L.rRim * 0.54);
        duckGroup.rotation.set(0.24, -0.68, -0.14);
        const railGeo = makeRoundedBox(0.07 * S, 0.06 * S, 0.96 * S, 0.015 * S, 1, 2.4);
        for (const sx of [-0.22 * S, 0.22 * S]) {
            const rail = makeMesh(`duckboard_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matWood);
            rail.position.set(sx, -0.02 * S, 0);
            duckGroup.add(rail);
        }
        railGeo.dispose();
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.045 * S, 0.13 * S, 0.012 * S, 1, 2.4));
        for (let p = 0; p < 5; p++) {
            const pl = makeMesh(`duckboard_plank_${p + 1}`, plankGeo, matWood);
            pl.position.set((rand() - 0.5) * 0.03 * S, 0.028 * S, -0.36 * S + p * 0.18 * S);
            pl.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.09, (rand() - 0.5) * 0.05);
            duckGroup.add(pl);
        }
        plankGeo.dispose();
        markNamedPart(duckGroup);
        animGroup.add(duckGroup);

        // 3 stacked burlap sandbags on rear-left (-X, -Z) rim for strong back_34 massing
        const bagGeo = makeRoundedBox(0.50 * S, 0.19 * S, 0.28 * S, 0.075 * S, 2, 2.25);
        const earGeo = makeRoundedBox(0.09 * S, 0.09 * S, 0.11 * S, 0.03 * S, 1, 2.3);
        const bagCoords = [
            [-L.rRim * 0.72, L.rimH * 0.92, -L.rRim * 0.48, 0.05, 0.58, -0.08],
            [-L.rRim * 0.36, L.rimH * 0.90, -L.rRim * 0.80, -0.04, 0.22, 0.06],
            [-L.rRim * 0.56, L.rimH * 0.92 + 0.15 * S, -L.rRim * 0.64, 0.06, 0.42, -0.05]
        ];
        bagCoords.forEach(([bx, by, bz, rx, ry, rz], idx) => {
            const bag = markNamedPart(makeMesh(`crater_sandbag_${idx + 1}`, bagGeo, matSandbag));
            bag.position.set(bx, by, bz);
            bag.rotation.set(rx, ry, rz);
            for (const ex of [-0.23 * S]) {
                const ear = makeMesh(`crater_sandbag_${idx + 1}_ear_${ex > 0 ? 'l' : 'r'}`, earGeo, matSandbag);
                ear.position.set(ex, 0, 0);
                bag.add(ear);
            }
            animGroup.add(bag);
        });
        bagGeo.dispose();
        earGeo.dispose();

        // Bent barbed-wire wooden stakes + coiled wire along rear-right rim (+X, -Z)
        const stakeA = [L.rRim * 0.42, L.rimH * 0.45, -L.rRim * 0.86];
        const stakeATop = [L.rRim * 0.48, L.rimH + 0.46 * S, -L.rRim * 0.92];
        const stakeB = [L.rRim * 0.92, L.rimH * 0.42, -L.rRim * 0.34];
        const stakeBTop = [L.rRim * 1.00, L.rimH + 0.42 * S, -L.rRim * 0.28];
        makeStrutBetween('wire_stake_1', stakeA, stakeATop, [0.036 * S, 0.028 * S], matWood, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('wire_stake_2', stakeB, stakeBTop, [0.036 * S, 0.028 * S], matWood, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('wire_stake_cross', [L.rRim * 0.34, L.rimH * 0.48, -L.rRim * 0.78], [L.rRim * 0.56, L.rimH + 0.34 * S, -L.rRim * 0.96], 0.024 * S, matWood, { parent: animGroup, embed: 0.03 * S });

        const wirePts = [];
        const coilSteps = 18;
        for (let k = 0; k <= coilSteps; k++) {
            const t = k / coilSteps;
            const bx = stakeATop[0] * (1 - t) + stakeBTop[0] * t;
            const by = (stakeATop[1] - 0.10 * S) * (1 - t) + (stakeBTop[1] - 0.10 * S) * t - Math.sin(t * Math.PI) * 0.10 * S;
            const bz = stakeATop[2] * (1 - t) + stakeBTop[2] * t;
            const coilAng = t * Math.PI * 6;
            wirePts.push([bx + Math.cos(coilAng) * 0.055 * S, by + Math.sin(coilAng) * 0.055 * S, bz + Math.sin(coilAng) * 0.03 * S]);
        }
        const wireCoil = markNamedPart(makeMesh('barbed_wire_coil', makeTaperedTube(wirePts, 0.011 * S, 24, 6), matIron));
        animGroup.add(wireCoil);

        // Buried corrugated hazard steel plate with 512px UXO warning stencil on front-left (-X, +Z) rim
        const plateMesh = markNamedPart(makeMesh('hazard_steel_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.42 * S, 0.05 * S, 0.014 * S, 2, 2.5)), matIron));
        plateMesh.position.set(-L.rRim * 0.70, L.rimH * 0.88, L.rRim * 0.52);
        plateMesh.rotation.set(-0.22, -0.58, 0.14);
        animGroup.add(plateMesh);
        mountSurfaceDecal('hazard_stencil_decal', plateMesh, hazardDecalMat, [0.46 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: plateMesh });

        // 3 spent brass shell casings embedded along front rim
        const casingGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.014 * S], [0.024 * S, 0.018 * S], [0.024 * S, 0.11 * S], [0.018 * S, 0.13 * S], [0, 0.13 * S]], 12);
        for (const [ci, cx, cz, ry, rz] of [
            [1, -0.24 * S, L.rRim * 0.86, 0.4, 1.38],
            [2, -0.10 * S, L.rRim * 0.92, -0.8, 1.46],
            [3, 0.16 * S, L.rRim * 0.88, 1.1, 1.34]
        ]) {
            const cs = makeMesh(`brass_casing_${ci}`, casingGeo, matBrass);
            cs.position.set(cx, L.rimH * 0.84, cz);
            cs.rotation.set(0.12, ry, rz);
            animGroup.add(cs);
        }
        casingGeo.dispose();
    }

    // Structure Option 2: Embedded dud artillery shell + mud impact crown + localized glowing embers
    if (hasSmolderingShell) {
        const shellGroup = K.makeGroup('crater_artillery_shell_group');
        shellGroup.position.set(0.06 * S, L.puddleY - 0.06 * S, -0.04 * S);
        shellGroup.rotation.set(-0.36, 0.42, 0.30);

        const shellProfile = [
            [0, -0.12 * S],
            [L.rShell * 0.72, -0.12 * S],
            [L.rShell * 0.96, 0.04 * S],
            [L.rShell, 0.28 * S],
            [L.rShell * 0.92, 0.42 * S],
            [L.rShell * 0.62, 0.56 * S],
            [L.rShell * 0.24, 0.64 * S],
            [0, L.shellLen]
        ];
        const shellBody = markNamedPart(makeMesh('crater_artillery_shell', makeLatheProfile(shellProfile, 18), matIron));
        shellGroup.add(shellBody);

        const bandProfile = [
            [0, 0.10 * S],
            [L.rShell * 1.07, 0.10 * S],
            [L.rShell * 1.07, 0.17 * S],
            [0, 0.17 * S]
        ];
        const brassBand = makeMesh('shell_brass_band', makeLatheProfile(bandProfile, 18), matBrass);
        shellGroup.add(brassBand);

        const fuzeTip = makeMesh('shell_fuze_cap', makeLatheProfile([[0, 0.58 * S], [L.rShell * 0.42, 0.58 * S], [L.rShell * 0.22, 0.66 * S], [0, L.shellLen + 0.03 * S]], 14), matBrass);
        shellGroup.add(fuzeTip);

        const finGeo = makeBeveledExtrude([[0, 0], [0.11 * S, 0.02 * S], [0.09 * S, 0.15 * S], [0, 0.18 * S]], 0.022 * S, 0.004 * S, { cornerRadius: 0.008 * S });
        for (let f = 0; f < 4; f++) {
            const fin = makeMesh(`shell_tail_fin_${f + 1}`, finGeo, matIron);
            const fAng = (f * Math.PI) * 0.5;
            fin.position.set(Math.cos(fAng) * L.rShell * 0.78, 0.02 * S, Math.sin(fAng) * L.rShell * 0.78);
            fin.rotation.y = -fAng;
            shellGroup.add(fin);
        }
        finGeo.dispose();
        animGroup.add(shellGroup);

        // Mud splash crown pushed up around the impact point
        const splashGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.0, seed: 53 });
        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2 + 0.25;
            const sp = makeMesh(`impact_mud_splash_${i + 1}`, splashGeo, matWetMud);
            sp.position.set(0.06 * S + Math.cos(ang) * 0.19 * S, L.puddleY + 0.015 * S, -0.04 * S + Math.sin(ang) * 0.19 * S);
            sp.rotation.y = -ang;
            animGroup.add(sp);
        }
        splashGeo.dispose();

        // Localized glowing slag embers nestled around impact collar (<= 5% accent area)
        const emberGeo = makeFaceted(makeSmoothBlob(0.055 * S, { wSeg: 6, hSeg: 5, amp: 0.22, scaleX: 1.2, scaleY: 0.7, scaleZ: 1.0, seed: 71 }));
        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2 + 0.58;
            const em = makeMesh(`crater_ember_${i + 1}`, emberGeo, matEmber, false);
            em.position.set(0.06 * S + Math.cos(ang) * 0.23 * S, L.puddleY + 0.03 * S, -0.04 * S + Math.sin(ang) * 0.23 * S);
            em.rotation.set(rand(), rand() * Math.PI, rand());
            animGroup.add(em);
        }
        emberGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.puddleY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_impact', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0.05 * S, L.rOuter * 0.92], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(craterBowl, { name: 'col_crater_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}