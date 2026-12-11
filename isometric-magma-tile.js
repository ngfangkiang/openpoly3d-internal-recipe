// Asset: isometric_magma_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top 1.732m Volcanic Magma Hex Tile with stepped obsidian terraces, recessed glowing lava fissures, spires, and optional basalt arch.
export const meta = {
    id: 'isometric_magma_tile',
    name: 'Isometric Magma Hex Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'volcanic_hazard', 'biome_wilderness'],
    sceneTags: ['hex', 'tile', 'isometric', 'magma', 'volcanic', 'lava', 'obsidian', 'strategy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'molten_obsidian', options: ['molten_obsidian', 'sulfur_caldera', 'abyssal_plasma'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        spireCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasMagmaArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Molten Obsidian Frontier', values: { colorway: 'molten_obsidian', accentColor: '', elevationLevel: 2, spireCount: 4, hasMagmaArch: true, nightMode: false } },
        compact_min: { label: 'Low Magma Flats', values: { colorway: 'molten_obsidian', accentColor: '', elevationLevel: 1, spireCount: 2, hasMagmaArch: false, nightMode: false } },
        grand_max: { label: 'Grand Sulfur Caldera', values: { colorway: 'sulfur_caldera', accentColor: '', elevationLevel: 4, spireCount: 6, hasMagmaArch: true, nightMode: false } },
        night_or_state: { label: 'Abyssal Night Fissure', values: { colorway: 'abyssal_plasma', accentColor: '#FF3B6B', elevationLevel: 3, spireCount: 5, hasMagmaArch: true, nightMode: true } },
        alt_silhouette: { label: 'Cracked Basalt Ridge', values: { colorway: 'sulfur_caldera', accentColor: '#FF9E2C', elevationLevel: 3, spireCount: 4, hasMagmaArch: false, nightMode: false } }
    },
    relatedAssets: ['volcanic_obsidian_tower', 'isometric_ash_plains_tile', 'lava_forge_shrine', 'magma_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand, seed,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['molten_obsidian', 'sulfur_caldera', 'abyssal_plasma'], 'molten_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const spireCount = clampInt(options.spireCount, 2, 6, 4);
    const hasMagmaArch = options.hasMagmaArch !== undefined ? Boolean(options.hasMagmaArch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, spireCount, hasMagmaArch, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'hex_tile', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        molten_obsidian: { bedrock: '#26242C', basalt: '#3A3640', obsidian: '#1E1C28', metal: '#B88446', magma: '#FF6B1A', ember: '#FFB347' },
        sulfur_caldera: { bedrock: '#2E2B26', basalt: '#4A4338', obsidian: '#26231E', metal: '#C9A24B', magma: '#FF9E2C', ember: '#FFE066' },
        abyssal_plasma: { bedrock: '#1F2230', basalt: '#32364A', obsidian: '#191B29', metal: '#8F9EB2', magma: '#FF3B6B', ember: '#FF85A1' }
    };
    const pal = PALETTES[colorway] || PALETTES.molten_obsidian;
    const magmaHex = resolveHex(accentColor, pal.magma);
    const emberHex = resolveHex(accentColor, pal.ember);

    const tierH = 0.14;
    const capTopY = 0.008;
    const plateauY = capTopY + (elevationLevel - 1) * tierH;
    const daisH = 0.026;
    const topY = plateauY + 0.018;
    const rTopTier = elevationLevel === 1 ? 0.90 : (0.78 - (elevationLevel - 2) * 0.12);
    const rPlateau = rTopTier * 0.78;
    const rDais = Math.min(0.24, rPlateau * 0.44);

    const L = strictLayout({
        rOuter: 1.0,
        skirtDepth: 0.40,
        capDepth: 0.056,
        capTopY,
        tierH,
        plateauY,
        daisH,
        topY,
        rTopTier,
        rPlateau,
        rDais,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBasalt = makeMat('mat_hex_basalt', 'primary_surface', {
        color: pal.basalt, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matObsidian = makeMat('mat_hex_obsidian', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.22, metalness: 0.35, hdrMetalness: 0.65
    });
    const matMetal = makeMat('mat_hex_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.85
    });
    const matMagma = makeMat('mat_hex_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.14, metalness: 0.08,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.15] });

    const matRuneDecal = makeCanvasDecal('mat_hex_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.42;
        ctx.strokeStyle = emberHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = i * (Math.PI / 3) - Math.PI / 2;
            const px = cx + Math.cos(a) * rOut;
            const py = cy + Math.sin(a) * rOut;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.56, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 6; i++) {
            const a = i * (Math.PI / 3) - Math.PI / 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (rOut * 0.56), cy + Math.sin(a) * (rOut * 0.56));
            ctx.lineTo(cx + Math.cos(a) * (rOut * 0.94), cy + Math.sin(a) * (rOut * 0.94));
            ctx.stroke();
        }
        ctx.fillStyle = emberHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.40, metalness: 0.15,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.25,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.molten_obsidian;
        const mHex = rHex(applied.accentColor, p.magma);
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_basalt) matByName.mat_hex_basalt.color.set(p.basalt);
        if (matByName.mat_hex_obsidian) matByName.mat_hex_obsidian.color.set(p.obsidian);
        if (matByName.mat_hex_metal) matByName.mat_hex_metal.color.set(p.metal);
        if (matByName.mat_hex_magma) {
            matByName.mat_hex_magma.color.set(mHex);
            setDayEmissive(matByName.mat_hex_magma, mHex, 0.45);
            setNightEmissive(matByName.mat_hex_magma, mHex, 1.55);
        }
        if (matByName.mat_hex_rune_decal) {
            setDayEmissive(matByName.mat_hex_rune_decal, eHex, 0.25);
            setNightEmissive(matByName.mat_hex_rune_decal, eHex, 1.25);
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

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.rOuter), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.rOuter * 0.986), L.capDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_biome_cap', capGeo, matBasalt));
    capMesh.position.set(0, L.capTopY - L.capDepth * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    for (let lv = 1; lv < elevationLevel; lv++) {
        const rTier = L.rOuter * (0.78 - (lv - 1) * 0.12);
        const tDepth = L.tierH + 0.020;
        const tTopY = L.capTopY + lv * L.tierH;
        const tGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(rTier), tDepth, 0.014, { axis: 'y', bevelSegments: 2 }));
        const tMesh = markNamedPart(makeMesh(`hex_terrace_${lv}`, tGeo, lv === elevationLevel - 1 ? matBasalt : matBedrock));
        tMesh.position.set(0, tTopY - tDepth * 0.5, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    const daisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rDais), L.daisH, 0.008, { axis: 'y', bevelSegments: 2 }));
    const daisMesh = markNamedPart(makeMesh('hex_central_dais', daisGeo, matBasalt));
    daisMesh.position.set(0, L.topY - L.daisH * 0.5, 0);
    animGroup.add(daisMesh);
    daisGeo.dispose();

    const decalSize = L.rDais * 1.48;
    mountSurfaceDecal('hex_dais_rune', daisMesh, matRuneDecal, [decalSize, decalSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const rRing = L.rDais + 0.032;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.018, 8, 24);
    ringGeo.rotateX(Math.PI * 0.5);
    const ringMesh = markNamedPart(makeMesh('hex_magma_ring', ringGeo, matMagma, false));
    ringMesh.position.set(0, L.plateauY + 0.002, 0);
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const veinLen = Math.max(0.16, L.rPlateau - rRing + 0.02);
    const veinGeo = makeRoundedBox(0.038, 0.016, veinLen, 0.006, { segments: 2, smoothness: L.smoothness });
    for (let v = 0; v < 3; v++) {
        const ang = v * (Math.PI * 2 / 3) + Math.PI / 6;
        const rMid = rRing + veinLen * 0.46;
        const vMesh = markNamedPart(makeMesh(`hex_magma_vein_${v + 1}`, veinGeo, matMagma, false));
        vMesh.position.set(Math.cos(ang) * rMid, L.plateauY + 0.004, Math.sin(ang) * rMid);
        vMesh.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(vMesh);
    }
    veinGeo.dispose();

    const plateW = Math.max(0.11, L.rPlateau * 0.34);
    const plateD = Math.max(0.10, L.rPlateau * 0.28);
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, 0.026, plateD, 0.007, { segments: 2, smoothness: L.smoothness }));
    for (let p = 0; p < 6; p++) {
        const ang = p * (Math.PI / 3);
        const rPlate = rRing + 0.065 + (p % 2) * 0.028;
        const clampedR = Math.min(rPlate, L.rPlateau * 0.78);
        const pMesh = makeMesh(`hex_basalt_plate_${p + 1}`, plateGeo, p % 2 === 0 ? matBasalt : matBedrock);
        pMesh.position.set(Math.cos(ang) * clampedR, L.plateauY + 0.009, Math.sin(ang) * clampedR);
        pMesh.rotation.set((rand() - 0.5) * 0.06, -ang + (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.06);
        animGroup.add(pMesh);
    }
    plateGeo.dispose();

    const bubbleGeo = makeSmoothBlob(0.028, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.0, seed: seed + 11 });
    for (let b = 0; b < 2; b++) {
        const ang = b * (Math.PI * 2 / 3) + Math.PI / 6;
        const rBub = rRing + veinLen * (0.35 + b * 0.28);
        const bMesh = makeMesh(`hex_magma_bubble_${b + 1}`, bubbleGeo, matMagma, false);
        bMesh.position.set(Math.cos(ang) * rBub, L.plateauY + 0.014, Math.sin(ang) * rBub);
        animGroup.add(bMesh);
    }
    bubbleGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.082, 0)));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036, 0)));
    for (let i = 0; i < spireCount; i++) {
        const ang = (i / spireCount) * Math.PI * 2 + 0.52;
        const rSpire = Math.min(L.rPlateau * (0.64 + (i % 2) * 0.14), 0.62);
        const sx = Math.cos(ang) * rSpire;
        const sz = Math.sin(ang) * rSpire;
        const hScale = 1.45 + (i % 3) * 0.35;
        const sMesh = markNamedPart(makeMesh(`hex_obsidian_spire_${i + 1}`, spireGeo, matObsidian));
        sMesh.position.set(sx, L.plateauY + 0.055 * hScale, sz);
        sMesh.scale.set(0.68, hScale, 0.62);
        sMesh.rotation.set(Math.sin(ang) * 0.20, -ang + 0.3, -Math.cos(ang) * 0.20);
        animGroup.add(sMesh);

        if (i < 4) {
            const eMesh = makeMesh(`hex_ember_shard_${i + 1}`, emberGeo, matMagma, false);
            eMesh.position.set(sx * 0.84, L.plateauY + 0.028, sz * 0.84);
            eMesh.scale.set(0.75, 1.35, 0.75);
            eMesh.rotation.set(0.22, ang, -0.18);
            animGroup.add(eMesh);
        }
    }
    spireGeo.dispose();
    emberGeo.dispose();

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.052, 0)));
    for (let k = 0; k < 6; k++) {
        const pa = k * (Math.PI / 3) + Math.PI / 6;
        const pr = 0.79;
        const peb = makeMesh(`hex_edge_pebble_${k + 1}`, pebbleGeo, k % 2 === 0 ? matBasalt : matBedrock);
        peb.position.set(Math.cos(pa) * pr, L.capTopY + 0.012, Math.sin(pa) * pr);
        peb.scale.set(1.12, 0.58, 0.92);
        peb.rotation.set((rand() - 0.5) * 0.18, pa, (rand() - 0.5) * 0.18);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    if (hasMagmaArch) {
        const archAng = Math.PI / 6;
        const rArchMid = Math.min(rRing + veinLen * 0.52, L.rPlateau * 0.72);
        const halfSpan = Math.min(0.145, L.rPlateau * 0.30);
        const cx = Math.cos(archAng) * rArchMid;
        const cz = Math.sin(archAng) * rArchMid;
        const tx = -Math.sin(archAng);
        const tz = Math.cos(archAng);

        const archPts = [
            [cx - tx * halfSpan, L.plateauY - 0.012, cz - tz * halfSpan],
            [cx - tx * (halfSpan * 0.62), L.plateauY + 0.115, cz - tz * (halfSpan * 0.62)],
            [cx, L.plateauY + 0.155, cz],
            [cx + tx * (halfSpan * 0.62), L.plateauY + 0.115, cz + tz * (halfSpan * 0.62)],
            [cx + tx * halfSpan, L.plateauY - 0.012, cz + tz * halfSpan]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, [0.036, 0.030, 0.026, 0.030, 0.036], 12, 8, {
            profile: 'd_trim', normalHint: [0, 1, 0]
        }));
        const archMesh = markNamedPart(makeMesh('hex_basalt_arch', archGeo, matObsidian));
        animGroup.add(archMesh);
        archGeo.dispose();

        const pierGeo = makeRoundedBox(0.072, 0.056, 0.072, 0.012, { segments: 2, smoothness: L.smoothness });
        const bollardGeo = new THREE.CylinderGeometry(0.014, 0.020, 0.048, 8);
        for (const [idx, sgn] of [-1, 1].entries()) {
            const px = cx + tx * halfSpan * sgn;
            const pz = cz + tz * halfSpan * sgn;
            const pier = makeMesh(`hex_arch_pier_${idx + 1}`, pierGeo, matBedrock);
            pier.position.set(px, L.plateauY + 0.016, pz);
            pier.rotation.y = -archAng;
            const bollard = makeMesh(`hex_arch_bollard_${idx + 1}`, bollardGeo, matMetal);
            bollard.position.set(px, L.plateauY + 0.062, pz);
            animGroup.add(pier, bollard);
        }
        pierGeo.dispose();
        bollardGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}