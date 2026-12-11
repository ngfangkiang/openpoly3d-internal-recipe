// Asset: insectoid_hive_nest | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted insectoid chitin hive spire with porous implicit brood chambers, honeycomb clusters, brood egg pods, and bioluminescent vents.
// Archetype: #15 nature_structure | Rig: static_diorama | Alignment: bottom-only

export const meta = {
    id: 'insectoid_hive_nest',
    name: 'Insectoid Hive Nest',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_landmark', 'organic_structure', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['insectoid', 'hive', 'nest', 'alien', 'exoplanet', 'organic', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chitin_amber', options: ['chitin_amber', 'void_violet', 'acid_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.8, max: 4.6, step: 0.3 },
        broodPods: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasVentCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amber Chitin Hive', values: { colorway: 'chitin_amber', accentColor: '', spireHeight: 3.6, broodPods: 3, hasVentCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Brood Mound', values: { colorway: 'chitin_amber', accentColor: '', spireHeight: 2.8, broodPods: 1, hasVentCrown: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Queen Colony Spire', values: { colorway: 'void_violet', accentColor: '', spireHeight: 4.6, broodPods: 5, hasVentCrown: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Swarm', values: { colorway: 'acid_emerald', accentColor: '#00E5FF', spireHeight: 3.9, broodPods: 4, hasVentCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Void Monolith Nest', values: { colorway: 'void_violet', accentColor: '#FF3B6B', spireHeight: 4.2, broodPods: 2, hasVentCrown: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_drone_crawler', 'bioluminescent_spore_cluster', 'chitin_brood_egg', 'exoplanet_resin_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
        makeStrutBetween, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chitin_amber', 'void_violet', 'acid_emerald'], 'chitin_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 2.8, 4.6, 3.6);
    const broodPods = clampInt(options.broodPods, 1, 5, 3);
    const hasVentCrown = options.hasVentCrown !== undefined ? Boolean(options.hasVentCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, broodPods, hasVentCrown, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        chitin_amber: { rock: '#48424D', chitin: '#7B4F3B', rib: '#462A24', wax: '#B8844A', resin: '#D47E28', glow: '#FF9E2C' },
        void_violet: { rock: '#3B394B', chitin: '#594270', rib: '#322446', wax: '#8868A2', resin: '#B04684', glow: '#FF3B6B' },
        acid_emerald: { rock: '#384644', chitin: '#3D6A56', rib: '#224038', wax: '#749B64', resin: '#39A878', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.chitin_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireH: spireHeight * S,
        broodPods,
        hasVentCrown,
        rPlinth: 2.25 * S,
        plinthH: 0.34 * S,
        rCrust: 1.72 * S,
        crustH: 0.14 * S,
        rSpireBase: 1.18 * S,
        rSpireMid: 0.94 * S,
        rSpireTop: 0.54 * S,
        entryW: 0.96 * S,
        entryH: 1.24 * S,
        entryZ: 1.08 * S,
        crownBaseY: (0.34 + spireHeight * 0.84) * S,
        crownH: 0.64 * S,
        crownTopY: (0.34 + spireHeight * 0.84 + 0.64) * S,
        rPod: 0.28 * S,
        rHex: 0.17 * S
    });

    const matRock = makeMat('mat_hive_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matChitin = makeMat('mat_hive_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.56, metalness: 0.06, microKind: 'scales', weathering: 'subtle'
    });
    const matRib = makeMat('mat_hive_rib', 'secondary_trim', {
        color: pal.rib, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.35, microKind: 'horn_bone'
    });
    const matWax = makeMat('mat_hive_wax', 'organic_skin', {
        color: pal.wax, roughness: 0.68, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matResin = makeMat('mat_hive_resin', 'glass_clear', {
        color: pal.resin, roughness: 0.14, metalness: 0.08, clearcoat: 0.55, clearcoatRoughness: 0.14
    });
    const matInterior = makeMat('mat_hive_interior', 'stone_mineral', {
        color: '#1A141B', roughness: 0.92, metalness: 0.0
    });
    const matGlow = makeMat('mat_hive_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.78, 1.22] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chitin_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hive_rock) matByName.mat_hive_rock.color.set(p.rock);
        if (matByName.mat_hive_chitin) matByName.mat_hive_chitin.color.set(p.chitin);
        if (matByName.mat_hive_rib) matByName.mat_hive_rib.color.set(p.rib);
        if (matByName.mat_hive_wax) matByName.mat_hive_wax.color.set(p.wax);
        if (matByName.mat_hive_resin) matByName.mat_hive_resin.color.set(p.resin);
        if (matByName.mat_hive_glow) {
            matByName.mat_hive_glow.color.set(g);
            setDayEmissive(matByName.mat_hive_glow, g, 0.25);
            setNightEmissive(matByName.mat_hive_glow, g, 1.55);
        }
    });

    const evalSpireRadius = (yVal) => {
        const u = Math.max(0, Math.min(1, (yVal - L.plinthH) / Math.max(0.01, L.spireH * 0.86)));
        const bulge = Math.sin(u * Math.PI) * 0.14 * S;
        return L.rSpireBase * (1 - u) + L.rSpireTop * u + bulge;
    };

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.97, L.plinthH * 0.72],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(20, 14), [1.04, 1.0, 0.96]);
    const plinthMesh = markNamedPart(makeMesh('hive_plinth_base', plinthGeo, matRock));
    animGroup.add(plinthMesh);

    const crustY = L.plinthH - 0.02 * S;
    const crustGeo = makeLatheProfile([
        [0, 0],
        [L.rCrust, 0],
        [L.rCrust * 0.96, L.crustH * 0.65],
        [L.rCrust * 0.84, L.crustH],
        [0, L.crustH]
    ], lodSeg(18, 12), [1.02, 1.0, 1.04]);
    const crustMesh = markNamedPart(makeMesh('hive_resin_crust', crustGeo, matWax));
    crustMesh.position.set(0, crustY, 0);
    animGroup.add(crustMesh);

    const spireBaseY = L.plinthH + L.crustH * 0.45;
    const spirePrimitives = [
        { op: 'add', pos: [0, spireBaseY + L.spireH * 0.14, 0], rx: L.rSpireBase * 1.06, ry: L.spireH * 0.24, rz: L.rSpireBase * 1.02 },
        { op: 'add', pos: [0, spireBaseY + L.spireH * 0.40, -0.04 * S], rx: L.rSpireMid * 1.02, ry: L.spireH * 0.26, rz: L.rSpireMid * 0.98 },
        { op: 'add', pos: [0, spireBaseY + L.spireH * 0.66, -0.06 * S], rx: L.rSpireTop * 1.32, ry: L.spireH * 0.22, rz: L.rSpireTop * 1.24 },
        { op: 'add', pos: [0.68 * S, spireBaseY + L.spireH * 0.12, -0.52 * S], rx: 0.62 * S, ry: 0.56 * S, rz: 0.58 * S },
        { op: 'add', pos: [-0.72 * S, spireBaseY + L.spireH * 0.14, -0.46 * S], rx: 0.58 * S, ry: 0.54 * S, rz: 0.62 * S },
        { op: 'add', pos: [0.06 * S, spireBaseY + L.spireH * 0.12, -0.82 * S], rx: 0.68 * S, ry: 0.58 * S, rz: 0.58 * S },
        { op: 'sub', pos: [0, spireBaseY + 0.58 * S, L.entryZ + 0.14 * S], rx: L.entryW * 0.44, ry: L.entryH * 0.42, rz: 0.56 * S }
    ];
    const spireGeo = makeImplicitBlob(spirePrimitives, { resolution: 22, blend: 0.24 * S, noiseAmp: 0.024 * S, noiseFreq: 2.2, creaseAO: 0.28, seed: 17 });
    const spireMesh = markNamedPart(makeMesh('hive_main_spire', spireGeo, matChitin));
    animGroup.add(spireMesh);

    const crownGeo = makeLatheProfile([
        [0, 0],
        [L.rSpireTop * 1.16, 0],
        [L.rSpireTop * 1.24, L.crownH * 0.28],
        [L.rSpireTop * 0.94, L.crownH * 0.68],
        [L.rSpireTop * 0.66, L.crownH],
        [0, L.crownH]
    ], lodSeg(18, 12));
    const crownMesh = markNamedPart(makeMesh('hive_crown_dome', crownGeo, matRib));
    crownMesh.position.set(0, L.crownBaseY - 0.10 * S, -0.05 * S);
    animGroup.add(crownMesh);

    const flueGeo = makeLatheProfile([
        [0, 0],
        [L.rSpireTop * 0.54, 0],
        [L.rSpireTop * 0.58, 0.22 * S],
        [L.rSpireTop * 0.44, 0.26 * S],
        [0, 0.26 * S]
    ], lodSeg(14, 10));
    const flueMesh = makeMesh('hive_crown_flue', flueGeo, matInterior);
    flueMesh.position.set(0, L.crownBaseY + L.crownH - 0.24 * S, -0.05 * S);
    animGroup.add(flueMesh);

    const coreOrbGeo = makeSmoothBlob(L.rSpireTop * 0.36, { wSeg: 12, hSeg: 10, amp: 0.08, scaleY: 0.85, seed: 31 });
    const coreOrbMesh = markNamedPart(makeMesh('hive_crown_core_glow', coreOrbGeo, matGlow, false));
    coreOrbMesh.position.set(0, L.crownBaseY + L.crownH - 0.06 * S, -0.05 * S);
    animGroup.add(coreOrbMesh);

    const entryCenterY = L.plinthH + L.entryH * 0.48;
    const entryRecessGeo = makeRecessedPanel(L.entryW, L.entryH, 0.36 * S, 0.16 * S, 0.24 * S, 0.03 * S);
    const entryRecess = markNamedPart(makeMesh('hive_entry_vestibule', entryRecessGeo, matRib));
    entryRecess.position.set(0, entryCenterY, L.entryZ - 0.06 * S);
    animGroup.add(entryRecess);

    const entryThroatGeo = makeRoundedBox(L.entryW * 0.64, L.entryH * 0.72, 0.10 * S, 0.04 * S, 2, 2.5);
    const entryThroat = makeMesh('hive_entry_throat', entryThroatGeo, matInterior, false);
    entryThroat.position.set(0, entryCenterY - 0.02 * S, L.entryZ - 0.14 * S);
    animGroup.add(entryThroat);

    const entryGlowGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.45, scaleY: 1.25, scaleZ: 0.45, seed: 11 });
    const entryGlow = makeMesh('hive_entry_inner_glow', entryGlowGeo, matGlow, false);
    entryGlow.position.set(0, entryCenterY + 0.06 * S, L.entryZ - 0.07 * S);
    animGroup.add(entryGlow);

    const archPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = Math.PI * (i / 10);
        archPts.push([
            Math.cos(ang) * (L.entryW * 0.54),
            L.plinthH + 0.10 * S + Math.sin(ang) * (L.entryH * 0.94),
            L.entryZ + 0.08 * S - Math.sin(ang) * 0.06 * S
        ]);
    }
    const entryArchGeo = makeTaperedTube(archPts, [0.16 * S, 0.13 * S, 0.15 * S, 0.13 * S, 0.16 * S], 14, 7, { profile: 'd_trim', normalHint: [0, 0, 1] });
    const entryArch = markNamedPart(makeMesh('hive_entry_arch_collar', entryArchGeo, matChitin));
    animGroup.add(entryArch);

    for (const sgn of [-1, 1]) {
        const mandiblePts = [
            [sgn * L.entryW * 0.56, L.plinthH + 0.22 * S, L.entryZ + 0.04 * S],
            [sgn * (L.entryW * 0.66), L.plinthH + 0.62 * S, L.entryZ + 0.24 * S],
            [sgn * (L.entryW * 0.46), L.plinthH + 1.06 * S, L.entryZ + 0.30 * S]
        ];
        const mGeo = makeTaperedTube(mandiblePts, [0.11 * S, 0.08 * S, 0.025 * S], 10, 6);
        const mMesh = makeMesh(`hive_entry_mandible_${sgn > 0 ? 'l' : 'r'}`, mGeo, matRib);
        animGroup.add(mMesh);
    }

    const crestPlateY = L.plinthH + L.entryH + 0.28 * S;
    const crestPlateZ = evalSpireRadius(crestPlateY) - 0.02 * S;
    const crestPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.56 * S, 0.14 * S, 0.08 * S, 2, 2.5));
    const crestPlate = markNamedPart(makeMesh('hive_crest_shield', crestPlateGeo, matRib));
    crestPlate.position.set(0, crestPlateY, crestPlateZ);
    crestPlate.rotation.x = -0.18;
    animGroup.add(crestPlate);

    const crestDecalMat = makeCanvasDecal('mat_hive_crest_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx2d.fillStyle = pal.rib;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.036;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        const hexR = w * 0.13;
        const centers = [[0, 0], [0, -hexR * 1.85], [0, hexR * 1.85], [-hexR * 1.62, -hexR * 0.92], [hexR * 1.62, -hexR * 0.92], [-hexR * 1.62, hexR * 0.92], [hexR * 1.62, hexR * 0.92]];
        for (const [dx, dy] of centers) {
            ctx2d.beginPath();
            for (let k = 0; k < 6; k++) {
                const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
                const px = cx + dx + Math.cos(a) * hexR * 0.86;
                const py = cy + dy + Math.sin(a) * hexR * 0.86;
                if (k === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
            }
            ctx2d.closePath();
            ctx2d.fillStyle = (dx === 0 && dy === 0) ? glowHex : pal.wax;
            ctx2d.fill();
            ctx2d.strokeStyle = '#1E1520';
            ctx2d.lineWidth = w * 0.018;
            ctx2d.stroke();
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.12, emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.18, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });
    mountSurfaceDecal('hive_crest_medallion', crestPlate, crestDecalMat, [0.46 * S, 0.46 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup });

    const ribAnglesDeg = [46, 104, 154, -154, -104, -46];
    for (let i = 0; i < ribAnglesDeg.length; i++) {
        const ang = (ribAnglesDeg[i] * Math.PI) / 180;
        const pts = [];
        for (let step = 0; step <= 5; step++) {
            const u = step / 5;
            const yPos = L.plinthH - 0.04 * S + u * (L.spireH * 0.88);
            const rHere = evalSpireRadius(yPos) + (step === 0 ? 0.34 * S : (1 - u) * 0.12 * S) - 0.05 * S;
            pts.push([Math.sin(ang) * rHere, yPos, Math.cos(ang) * rHere]);
        }
        const ribGeo = makeTaperedTube(pts, [0.16 * S, 0.14 * S, 0.12 * S, 0.10 * S, 0.07 * S, 0.04 * S], 12, 6, { profile: 'd_trim', normalHint: [Math.sin(ang), 0.15, Math.cos(ang)] });
        const ribMesh = makeMesh(`hive_carapace_rib_${i + 1}`, ribGeo, matRib);
        animGroup.add(ribMesh);
    }

    const hexPts = [];
    for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        hexPts.push([Math.cos(a) * L.rHex, Math.sin(a) * L.rHex]);
    }
    const hexCellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.24 * S, 0.02 * S, { cornerRadius: 0.02 * S }));
    const hexCoreGeo = makeBeveledExtrude(hexPts.map(([hx, hy]) => [hx * 0.66, hy * 0.66]), 0.10 * S, 0.012 * S);

    const combClusters = [
        { deg: 68, yFrac: 0.34, glowIdx: 1 },
        { deg: -72, yFrac: 0.42, glowIdx: 0 },
        { deg: 142, yFrac: 0.48, glowIdx: 2 },
        { deg: -136, yFrac: 0.30, glowIdx: 1 }
    ];
    const cellOffsets = [[0, 0], [L.rHex * 1.56, L.rHex * 0.90], [0, L.rHex * 1.78]];
    for (let ci = 0; ci < combClusters.length; ci++) {
        const cl = combClusters[ci];
        const ang = (cl.deg * Math.PI) / 180;
        const baseY = L.plinthH + L.spireH * cl.yFrac;
        const rSurf = evalSpireRadius(baseY) - 0.04 * S;
        for (let j = 0; j < cellOffsets.length; j++) {
            const [ox, oy] = cellOffsets[j];
            const tx = Math.cos(ang), tz = -Math.sin(ang);
            const nx = Math.sin(ang), nz = Math.cos(ang);
            const px = nx * rSurf + tx * ox;
            const py = baseY + oy;
            const pz = nz * rSurf + tz * ox;
            const cell = makeMesh(`hive_comb_cell_${ci + 1}_${j + 1}`, hexCellGeo, matWax);
            cell.position.set(px, py, pz);
            cell.rotation.set(-0.14, ang, 0);
            animGroup.add(cell);
            const isLit = j === cl.glowIdx;
            const core = makeMesh(`hive_comb_fill_${ci + 1}_${j + 1}`, hexCoreGeo, isLit ? matGlow : matInterior, false);
            core.position.set(px + nx * 0.095 * S, py + 0.01 * S, pz + nz * 0.095 * S);
            core.rotation.set(-0.14, ang, 0);
            animGroup.add(core);
        }
    }
    hexCellGeo.dispose();
    hexCoreGeo.dispose();

    let sideVentMesh = null;
    if (L.hasVentCrown) {
        const ventH = L.spireH * 0.56;
        const rVentBase = 0.46 * S;
        const rVentTop = 0.26 * S;
        const ventGeo = makeLatheProfile([
            [0, 0],
            [rVentBase, 0],
            [rVentBase * 0.92, ventH * 0.35],
            [rVentTop * 1.18, ventH * 0.78],
            [rVentTop * 1.32, ventH * 0.94],
            [rVentTop, ventH],
            [0, ventH]
        ], lodSeg(16, 10));
        sideVentMesh = markNamedPart(makeMesh('hive_side_vent_spire', ventGeo, matChitin));
        sideVentMesh.position.set(0.92 * S, L.plinthH + 0.14 * S, -0.44 * S);
        sideVentMesh.rotation.set(-0.12, 0.25, -0.26);
        animGroup.add(sideVentMesh);

        const ventGlowGeo = makeSmoothBlob(rVentTop * 0.74, { wSeg: 10, hSeg: 8, amp: 0.08, scaleY: 0.65, seed: 41 });
        const ventGlow = makeMesh('hive_side_vent_glow', ventGlowGeo, matGlow, false);
        ventGlow.position.set(0.92 * S + Math.sin(0.26) * ventH, L.plinthH + 0.14 * S + Math.cos(0.26) * ventH - 0.04 * S, -0.44 * S - Math.sin(0.12) * ventH * 0.6);
        animGroup.add(ventGlow);

        const spiralGeo = wrapRibbonOnSurface((yVal) => evalSpireRadius(yVal), L.plinthH + L.spireH * 0.32, L.crownBaseY - 0.04 * S, {
            turns: 1.35, samples: 28, thickness: 0.075 * S, width: 0.14 * S, embed: 0.025 * S, startDeg: 35, profile: 'strap'
        });
        const spiralMesh = markNamedPart(makeMesh('hive_bio_vein_spiral', spiralGeo, matResin));
        animGroup.add(spiralMesh);

        const crestPts = [
            [-0.78 * S, L.plinthH + L.spireH * 0.24, 0.22 * S],
            [-1.18 * S, L.plinthH + L.spireH * 0.54, 0.08 * S],
            [-0.92 * S, L.plinthH + L.spireH * 0.78, -0.10 * S],
            [-0.46 * S, L.crownBaseY + 0.14 * S, -0.06 * S]
        ];
        const dorsalGeo = makeTaperedTube(crestPts, [0.14 * S, 0.12 * S, 0.10 * S, 0.05 * S], 14, 7);
        const dorsalMesh = markNamedPart(makeMesh('hive_asymmetric_tendril', dorsalGeo, matRib));
        animGroup.add(dorsalMesh);

        for (let hi = 0; hi < 3; hi++) {
            const hAng = ((hi * 120 + 25) * Math.PI) / 180;
            const hornPts = [
                [Math.sin(hAng) * L.rSpireTop * 0.92, L.crownBaseY + 0.12 * S, -0.05 * S + Math.cos(hAng) * L.rSpireTop * 0.92],
                [Math.sin(hAng) * L.rSpireTop * 1.24, L.crownBaseY + 0.54 * S, -0.05 * S + Math.cos(hAng) * L.rSpireTop * 1.24],
                [Math.sin(hAng) * L.rSpireTop * 0.96, L.crownTopY + 0.24 * S, -0.05 * S + Math.cos(hAng) * L.rSpireTop * 0.96]
            ];
            const hornMesh = makeMesh(`hive_crown_horn_${hi + 1}`, makeTaperedTube(hornPts, [0.09 * S, 0.065 * S, 0.02 * S], 10, 6), matRib);
            animGroup.add(hornMesh);
        }
    }

    const podSlotsDeg = [-32, 36, -124, 128, 178];
    const podCupGeo = makeLatheProfile([
        [0, 0],
        [L.rPod * 1.12, 0],
        [L.rPod * 1.18, 0.16 * S],
        [L.rPod * 0.94, 0.22 * S],
        [0, 0.22 * S]
    ], lodSeg(14, 10));
    const podEggGeo = makeSmoothBlob(L.rPod * 0.86, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 0.88, scaleY: 1.36, scaleZ: 0.88, seed: 23 });
    const podGlowGeo = makeSmoothBlob(L.rPod * 0.34, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.25, seed: 29 });

    const podRingR = L.rPlinth * 0.72;
    for (let pi = 0; pi < L.broodPods; pi++) {
        const ang = (podSlotsDeg[pi % podSlotsDeg.length] * Math.PI) / 180;
        const px = Math.sin(ang) * podRingR;
        const pz = Math.cos(ang) * podRingR;
        const podY = L.plinthH - 0.03 * S;
        const cup = makeMesh(`hive_brood_cup_${pi + 1}`, podCupGeo, matWax);
        cup.position.set(px, podY, pz);
        animGroup.add(cup);

        const egg = markNamedPart(makeMesh(`hive_brood_egg_${pi + 1}`, podEggGeo, matResin));
        egg.position.set(px, podY + 0.34 * S, pz);
        egg.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
        animGroup.add(egg);

        const pGlow = makeMesh(`hive_brood_glow_${pi + 1}`, podGlowGeo, matGlow, false);
        pGlow.position.set(px + Math.sin(ang) * L.rPod * 0.44, podY + 0.42 * S, pz + Math.cos(ang) * L.rPod * 0.44);
        animGroup.add(pGlow);

        const rLink = evalSpireRadius(L.plinthH + 0.42 * S) - 0.08 * S;
        makeStrutBetween(
            `hive_brood_tendril_${pi + 1}`,
            [Math.sin(ang) * rLink, L.plinthH + 0.36 * S, Math.cos(ang) * rLink],
            [px, podY + 0.14 * S, pz],
            [0.065 * S, 0.048 * S],
            matRib,
            { parent: animGroup, embed: 0.04 * S }
        );
    }
    podCupGeo.dispose();
    podEggGeo.dispose();
    podGlowGeo.dispose();

    const pustuleGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.15, seed: 53 });
    for (const [k, deg, yF] of [[1, 18, 0.62], [2, -24, 0.56], [3, 162, 0.28], [4, -152, 0.54]]) {
        const a = (deg * Math.PI) / 180;
        const py = L.plinthH + L.spireH * yF;
        const rP = evalSpireRadius(py) - 0.02 * S;
        const pust = makeMesh(`hive_resin_pustule_${k}`, pustuleGeo, matResin);
        pust.position.set(Math.sin(a) * rP, py, Math.cos(a) * rP);
        animGroup.add(pust);
    }
    pustuleGeo.dispose();

    const rockGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.32, scaleY: 0.68, scaleZ: 1.05, seed: 67 });
    for (const [ri, rx, rz, ry] of [[1, 1.48 * S, 0.88 * S, 0.4], [2, -1.52 * S, 0.62 * S, 1.2], [3, 0.42 * S, -1.62 * S, 2.1]]) {
        const rk = makeMesh(`hive_plinth_rock_${ri}`, rockGeo, matRock);
        rk.position.set(rx, L.plinthH + 0.05 * S, rz);
        rk.rotation.y = ry;
        animGroup.add(rk);
    }
    rockGeo.dispose();

    addSocket('front_entry', animGroup, [0, L.plinthH, L.entryZ + 0.34 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.crownTopY + 0.04 * S, -0.05 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_breath', 'prop_small'] });
    addAutoCollider(plinthMesh, { name: 'col_hive_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([spireMesh, crownMesh], { name: 'col_hive_spire', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    if (sideVentMesh) {
        addAutoCollider(sideVentMesh, { name: 'col_hive_side_vent', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}