// Asset: hex_alien_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z Hex Tile (1.732m flat-to-flat, y=0 mating plane, -0.40m dual-strata skirt)
// Exoplanet stepped basalt terraces, bioluminescent crystal spires, spore flora & obsidian relay monolith

export const meta = {
    id: 'hex_alien_tile',
    name: 'Hex Alien Exoplanet Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'resource_deposit'],
    sceneTags: ['hex', 'tile', 'strategy', 'alien', 'exoplanet', 'bioluminescent', 'crystal', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'xenon_violet', options: ['xenon_violet', 'acid_mycelium', 'crimson_crater'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        spireCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasSporeFlora: { type: 'boolean', group: 'structure', default: true },
        hasRelayMonolith: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Xenon Violet Basin',
            values: { colorway: 'xenon_violet', accentColor: '', elevationLevel: 2, spireCount: 4, hasSporeFlora: true, hasRelayMonolith: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Crater Flats',
            values: { colorway: 'crimson_crater', accentColor: '', elevationLevel: 1, spireCount: 2, hasSporeFlora: false, hasRelayMonolith: false, nightMode: false }
        },
        grand_max: {
            label: 'Acid Mycelium Citadel',
            values: { colorway: 'acid_mycelium', accentColor: '', elevationLevel: 4, spireCount: 6, hasSporeFlora: true, hasRelayMonolith: true, nightMode: false }
        },
        night_or_state: {
            label: 'Bioluminescent Night',
            values: { colorway: 'xenon_violet', accentColor: '#00E5FF', elevationLevel: 3, spireCount: 5, hasSporeFlora: true, hasRelayMonolith: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Crimson Spore Ridge',
            values: { colorway: 'crimson_crater', accentColor: '#FF3B6B', elevationLevel: 3, spireCount: 4, hasSporeFlora: true, hasRelayMonolith: false, nightMode: false }
        }
    },
    relatedAssets: ['hex_crystal_mine', 'alien_spore_tree', 'alien_obelisk_beacon', 'hex_volcanic_fissure'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['xenon_violet', 'acid_mycelium', 'crimson_crater'], 'xenon_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const spireCount = clampInt(options.spireCount, 2, 6, 4);
    const hasSporeFlora = options.hasSporeFlora !== undefined ? Boolean(options.hasSporeFlora) : true;
    const hasRelayMonolith = options.hasRelayMonolith !== undefined ? Boolean(options.hasRelayMonolith) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, spireCount, hasSporeFlora, hasRelayMonolith, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'hex_tile',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        xenon_violet: {
            bedrock: '#2B2438',
            soil: '#4B3B6B',
            rock: '#3A314D',
            flora: '#6C4B9E',
            metal: '#485060',
            ichor: '#1E8FA8',
            glow: '#00E5FF'
        },
        acid_mycelium: {
            bedrock: '#26302B',
            soil: '#3D5C4A',
            rock: '#34473E',
            flora: '#5F8F4B',
            metal: '#4A5550',
            ichor: '#3CA84C',
            glow: '#7CFF3B'
        },
        crimson_crater: {
            bedrock: '#302026',
            soil: '#6E353B',
            rock: '#4D2B32',
            flora: '#9E4B62',
            metal: '#524448',
            ichor: '#B8324E',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.xenon_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.14;
    const topY = (elevationLevel - 1) * tierH;
    const L = strictLayout({
        rHex: 1.0,
        skirtDepth: 0.40,
        capDepth: 0.06,
        tierH,
        topY,
        rCrater: 0.21,
        monolithW: 0.17,
        monolithH: 0.44,
        monolithD: 0.13
    });

    const matBedrock = makeMat('mat_alien_bedrock', 'stone_mineral', {
        color: pal.bedrock,
        roughness: 0.90,
        metalness: 0.03,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_alien_soil', 'primary_surface', {
        color: pal.soil,
        roughness: 0.85,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_alien_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.87,
        metalness: 0.05,
        microTexture: true,
        microKind: 'stone'
    });
    const matFlora = makeMat('mat_alien_flora', 'organic_skin', {
        color: pal.flora,
        roughness: 0.46,
        metalness: 0.04,
        microTexture: true,
        microKind: 'scales'
    });
    const matMetal = makeMat('mat_alien_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.55,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'panel_lines'
    });
    const matIchor = makeMat('mat_alien_ichor', 'glass_clear', {
        color: pal.ichor,
        roughness: 0.10,
        metalness: 0.16,
        emissive: pal.ichor,
        emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: pal.ichor,
        dayEmissiveIntensity: 0.22,
        nightEmissive: pal.ichor,
        nightEmissiveIntensity: 0.95
    });
    const matCrystal = makeMat('mat_alien_crystal', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.14,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matGlyphDecal = makeCanvasDecal('mat_monolith_glyph', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.fillStyle = glowHex;
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        const cx = w * 0.5;
        const drawHex = (cy, rad) => {
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const a = i * (Math.PI / 3) - Math.PI / 2;
                const px = cx + Math.cos(a) * rad;
                const py = cy + Math.sin(a) * rad;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        };
        drawHex(h * 0.28, w * 0.24);
        drawHex(h * 0.56, w * 0.16);
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.08);
        ctx.lineTo(cx, h * 0.88);
        ctx.moveTo(cx - w * 0.18, h * 0.74);
        ctx.lineTo(cx + w * 0.18, h * 0.74);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, h * 0.28, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256,
        height: 512,
        roughness: 0.20,
        metalness: 0.10,
        transparent: true,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.xenon_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_bedrock) matByName.mat_alien_bedrock.color.set(p.bedrock);
        if (matByName.mat_alien_soil) matByName.mat_alien_soil.color.set(p.soil);
        if (matByName.mat_alien_rock) matByName.mat_alien_rock.color.set(p.rock);
        if (matByName.mat_alien_flora) matByName.mat_alien_flora.color.set(p.flora);
        if (matByName.mat_alien_metal) matByName.mat_alien_metal.color.set(p.metal);
        if (matByName.mat_alien_ichor) {
            matByName.mat_alien_ichor.color.set(p.ichor);
            setDayEmissive(matByName.mat_alien_ichor, p.ichor, 0.22);
            setNightEmissive(matByName.mat_alien_ichor, p.ichor, 0.95);
        }
        if (matByName.mat_alien_crystal) {
            matByName.mat_alien_crystal.color.set(g);
            setDayEmissive(matByName.mat_alien_crystal, g, 0.42);
            setNightEmissive(matByName.mat_alien_crystal, g, 1.50);
        }
        if (matByName.mat_monolith_glyph) {
            matByName.mat_monolith_glyph.color.set(g);
            setDayEmissive(matByName.mat_monolith_glyph, g, 0.35);
            setNightEmissive(matByName.mat_monolith_glyph, g, 1.35);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const tierRadii = [];
    for (let lv = 1; lv < elevationLevel; lv++) {
        tierRadii.push({ lv, rTier: L.rHex * (0.84 - (lv - 1) * 0.13) });
    }

    const evalTileY = (x, z) => {
        let surfaceY = 0;
        const ax = Math.abs(x);
        const az = Math.abs(z);
        for (let i = 0; i < tierRadii.length; i++) {
            const apothem = tierRadii[i].rTier * 0.84;
            if (ax <= apothem && ax * 0.5 + az * 0.866 <= apothem) {
                surfaceY = tierRadii[i].lv * L.tierH;
            }
        }
        return surfaceY;
    };

    // 1. Primary Dual-Strata Hex Base (y = 0 mating plane, -0.40m skirt)
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.rHex), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.rHex * 0.992), L.capDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_alien_cap', capGeo, matSoil));
    capMesh.position.set(0, -0.028, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // 2. Stepped Alien Basalt Terraces (elevationLevel 2..4)
    for (let i = 0; i < tierRadii.length; i++) {
        const { lv, rTier } = tierRadii[i];
        const tGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.02, 0.015, { axis: 'y', bevelSegments: 2 })
        );
        const tMesh = markNamedPart(makeMesh(`hex_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matSoil : matRock));
        tMesh.position.set(0, (lv - 0.5) * L.tierH, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // 3. Central Recessed Alien Crater & Bioluminescent Ichor Pool
    const craterRimGeo = makeLatheProfile([
        [0.0, -0.015],
        [L.rCrater * 1.15, -0.015],
        [L.rCrater * 1.06, 0.042],
        [L.rCrater * 0.84, 0.052],
        [L.rCrater * 0.72, 0.016],
        [0.0, 0.012]
    ], 14);
    const craterRim = markNamedPart(makeMesh('hex_crater_rim', craterRimGeo, matRock));
    craterRim.position.set(-0.08, L.topY, 0.06);
    animGroup.add(craterRim);
    craterRimGeo.dispose();

    const poolGeo = makeLatheProfile([
        [0.0, 0.010],
        [L.rCrater * 0.74, 0.010],
        [L.rCrater * 0.72, 0.032],
        [0.0, 0.034]
    ], 14);
    const poolMesh = markNamedPart(makeMesh('hex_ichor_pool', poolGeo, matIchor, false));
    poolMesh.position.set(-0.08, L.topY, 0.06);
    animGroup.add(poolMesh);
    poolGeo.dispose();

    // 4. Tapered Alien Crystal Spires + Mineral Collars
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0.0, -0.02],
        [0.055, -0.02],
        [0.068, 0.06],
        [0.052, 0.18],
        [0.026, 0.29],
        [0.0, 0.34]
    ], 7)));
    const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0.0, -0.02],
        [0.095, -0.02],
        [0.082, 0.045],
        [0.052, 0.065],
        [0.0, 0.065]
    ], 8)));

    const spireRingR = Math.min(0.36, 0.24 + (4 - elevationLevel) * 0.035);
    for (let i = 0; i < spireCount; i++) {
        const ang = (i / spireCount) * Math.PI * 2 + 0.55;
        const dist = spireRingR + (i % 2) * 0.07;
        const sx = Math.cos(ang) * dist;
        const sz = Math.sin(ang) * dist;
        const sy = evalTileY(sx, sz);

        const colMesh = makeMesh(`hex_spire_collar_${i + 1}`, collarGeo, matRock);
        colMesh.position.set(sx, sy, sz);
        colMesh.rotation.y = ang;
        animGroup.add(colMesh);

        const spMesh = makeMesh(`hex_alien_spire_${i + 1}`, spireGeo, matCrystal, false);
        const hScale = 0.85 + (i % 3) * 0.22;
        spMesh.position.set(sx, sy + 0.02, sz);
        spMesh.scale.set(0.88, hScale, 0.88);
        spMesh.rotation.set((rand() - 0.5) * 0.24, ang + 0.3, (rand() - 0.5) * 0.24);
        animGroup.add(spMesh);
    }
    spireGeo.dispose();
    collarGeo.dispose();

    // 5. Faceted Alien Boulders, Outer Crust Pebbles & Glowing Mineral Shards
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.115, 1)));
    const boulderCoords = [
        [0.44, 0.26, 1.05, 0.72, 0.92],
        [-0.46, -0.22, 0.95, 0.68, 1.08],
        [0.24, -0.44, 0.88, 0.65, 0.95],
        [-0.26, 0.45, 0.92, 0.70, 0.86]
    ];
    for (let i = 0; i < boulderCoords.length; i++) {
        const [bx, bz, sx, sy, sz] = boulderCoords[i];
        const by = evalTileY(bx, bz);
        const bMesh = makeMesh(`hex_basalt_boulder_${i + 1}`, boulderGeo, i % 2 === 0 ? matRock : matBedrock);
        bMesh.position.set(bx, by + 0.032, bz);
        bMesh.scale.set(sx, sy, sz);
        bMesh.rotation.set(0.12 * i, i * 1.15, -0.08 * i);
        animGroup.add(bMesh);
    }
    boulderGeo.dispose();

    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.058, 0));
    for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * Math.PI * 2 + 0.22;
        const pr = 0.56 + (p % 2) * 0.06;
        const px = Math.cos(pa) * pr;
        const pz = Math.sin(pa) * pr;
        const py = evalTileY(px, pz);
        const peb = makeMesh(`hex_crust_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matRock : matBedrock);
        peb.position.set(px, py + 0.012, pz);
        peb.scale.set(1.18, 0.52, 0.90);
        peb.rotation.y = pa;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048, 0)));
    for (let k = 0; k < 4; k++) {
        const ka = (k / 4) * Math.PI * 2 + 0.88;
        const kx = Math.cos(ka) * 0.28;
        const kz = Math.sin(ka) * 0.28;
        const ky = evalTileY(kx, kz);
        const sh = makeMesh(`hex_glow_shard_${k + 1}`, shardGeo, matCrystal, false);
        sh.position.set(kx, ky + 0.028, kz);
        sh.scale.set(0.72, 1.35, 0.72);
        sh.rotation.set(0.22, ka, -0.18);
        animGroup.add(sh);
    }
    shardGeo.dispose();

    // 6. Bioluminescent Alien Spore Flora (Structure Toggle)
    if (hasSporeFlora) {
        const capFloraGeo = makeLatheProfile([
            [0.0, 0.0],
            [0.095, 0.008],
            [0.115, 0.032],
            [0.088, 0.068],
            [0.042, 0.088],
            [0.0, 0.094]
        ], 12);
        const gillGeo = makeLatheProfile([
            [0.0, -0.008],
            [0.072, -0.002],
            [0.076, 0.012],
            [0.0, 0.014]
        ], 10);

        const floraSpots = [
            [-0.44, 0.26, 1.0, 0.15],
            [-0.30, 0.42, 0.78, -0.22],
            [0.45, -0.26, 0.92, 0.30]
        ];
        for (let f = 0; f < floraSpots.length; f++) {
            const [fx, fz, fScale, lean] = floraSpots[f];
            const fy = evalTileY(fx, fz);
            const stalkH = 0.19 * fScale;
            const stalkGeo = makeTaperedTube([
                [0, -0.02, 0],
                [lean * 0.08, stalkH * 0.45, 0.015],
                [lean * 0.14, stalkH, 0.02]
            ], [0.028 * fScale, 0.020 * fScale, 0.016 * fScale], 8, 8);
            const stalk = makeMesh(`hex_spore_stalk_${f + 1}`, stalkGeo, matBedrock);
            stalk.position.set(fx, fy, fz);
            animGroup.add(stalk);
            stalkGeo.dispose();

            const tipX = fx + lean * 0.14;
            const tipY = fy + stalkH - 0.012;
            const tipZ = fz + 0.02;

            const fCap = makeMesh(`hex_spore_cap_${f + 1}`, capFloraGeo, matFlora);
            fCap.position.set(tipX, tipY, tipZ);
            fCap.scale.setScalar(fScale);
            fCap.rotation.set(0.08, f * 1.4, -lean * 0.35);
            animGroup.add(fCap);

            const fGill = makeMesh(`hex_spore_gill_${f + 1}`, gillGeo, matCrystal, false);
            fGill.position.set(tipX, tipY - 0.004, tipZ);
            fGill.scale.setScalar(fScale);
            fGill.rotation.set(0.08, f * 1.4, -lean * 0.35);
            animGroup.add(fGill);
        }
        capFloraGeo.dispose();
        gillGeo.dispose();
    }

    // 7. Asymmetric Alien Obsidian Relay Monolith (Structure Toggle)
    if (hasRelayMonolith) {
        const mx = 0.24;
        const mz = -0.18;
        const my = evalTileY(mx, mz);

        const plinthGeo = makeRoundedBox(L.monolithW * 1.38, 0.07, L.monolithD * 1.38, 0.014, { segments: 2, smoothness: 2.35, taper: 0.88 });
        const plinthMesh = markNamedPart(makeMesh('hex_monolith_plinth', plinthGeo, matMetal));
        plinthMesh.position.set(mx, my + 0.02, mz);
        plinthMesh.rotation.y = -0.45;
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const shaftGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.monolithW, L.monolithH, L.monolithD, 0.016, { segments: 2, smoothness: 2.45, taper: 0.72 })
        );
        const shaftMesh = markNamedPart(makeMesh('hex_relay_monolith', shaftGeo, matBedrock));
        shaftMesh.position.set(mx, my + 0.045 + L.monolithH * 0.5, mz);
        shaftMesh.rotation.y = -0.45;
        animGroup.add(shaftMesh);
        shaftGeo.dispose();

        const bandGeo = makeRoundedBox(L.monolithW * 0.94, 0.036, L.monolithD * 0.94, 0.008, { segments: 2, smoothness: 2.4 });
        const bandMesh = makeMesh('hex_monolith_collar', bandGeo, matMetal);
        bandMesh.position.set(mx, my + 0.045 + L.monolithH * 0.78, mz);
        bandMesh.rotation.y = -0.45;
        animGroup.add(bandMesh);
        bandGeo.dispose();

        const crownGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055, 0)));
        const crownMesh = markNamedPart(makeMesh('hex_monolith_beacon', crownGeo, matCrystal, false));
        crownMesh.position.set(mx, my + 0.045 + L.monolithH + 0.032, mz);
        crownMesh.scale.set(0.85, 1.45, 0.85);
        crownMesh.rotation.y = -0.45;
        animGroup.add(crownMesh);
        crownGeo.dispose();

        mountSurfaceDecal('hex_monolith_glyph_front', shaftMesh, matGlyphDecal, [L.monolithW * 0.56, L.monolithH * 0.62], {
            face: '+z',
            surfaceOffset: 0.005,
            conformToSurface: 'auto'
        });
        mountSurfaceDecal('hex_monolith_glyph_back', shaftMesh, matGlyphDecal, [L.monolithW * 0.56, L.monolithH * 0.62], {
            face: '-z',
            surfaceOffset: 0.005,
            conformToSurface: 'auto'
        });
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_alien_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}