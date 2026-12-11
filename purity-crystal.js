// Asset: purity_crystal | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Faceted crystalline purity relic with volumetric inner core, gilded chalice cradle & orbiting halo rings.

export const meta = {
    id: 'purity_crystal',
    name: 'Purity Crystal',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_relic', 'purification_buff'],
    sceneTags: ['crystal', 'purity', 'relic', 'powerup', 'pickup', 'gem', 'holy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        hasHaloRings: { type: 'boolean', group: 'structure', default: true },
        hasRunicCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Radiant Purity Crystal',
            values: { rarity: 'legendary', accentColor: '', crystalHeight: 1.0, hasHaloRings: true, hasRunicCradle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Raw Purity Shard',
            values: { rarity: 'rare', accentColor: '', crystalHeight: 0.80, hasHaloRings: false, hasRunicCradle: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Sanctum Relic',
            values: { rarity: 'legendary', accentColor: '', crystalHeight: 1.25, hasHaloRings: true, hasRunicCradle: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Astral Core',
            values: { rarity: 'epic', accentColor: '#00E5FF', crystalHeight: 1.05, hasHaloRings: true, hasRunicCradle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cradled Sanctum Spire',
            values: { rarity: 'epic', accentColor: '#A8F5FF', crystalHeight: 1.15, hasHaloRings: false, hasRunicCradle: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mana_shard_cluster', 'radiant_health_orb', 'sanctuary_pedestal', 'holy_ward_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.78, 1.28, 1.0);
    const hasHaloRings = options.hasHaloRings !== undefined ? Boolean(options.hasHaloRings) : true;
    const hasRunicCradle = options.hasRunicCradle !== undefined ? Boolean(options.hasRunicCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, crystalHeight, hasHaloRings, hasRunicCradle, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { core: '#4FD8FF', shell: '#D8F6FF', metal: '#B8C4D0', stone: '#DDE4EC', trim: '#2E435A' },
        epic: { core: '#7DF3FF', shell: '#E2FAFF', metal: '#D4A24C', stone: '#E6E9EF', trim: '#344966' },
        legendary: { core: '#00E5FF', shell: '#EBFBFF', metal: '#E2B454', stone: '#EEF2F6', trim: '#283C5C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const coreHex = resolveHex(accentColor, pal.core);

    const plinthH = 0.064 * S;
    const inlayH = 0.020 * S;
    const collarH = 0.028 * S;
    const stemTopY = plinthH + inlayH + collarH;
    const crystalH = 0.34 * S * crystalHeight;
    const rCrystal = 0.088 * S;
    const rMaxBody = Math.max(0.138 * S, rCrystal * 1.48);

    const L = strictLayout({
        S,
        plinthH,
        inlayH,
        collarH,
        stemTopY,
        rPlinth: 0.138 * S,
        rInlay: 0.122 * S,
        rCollar: 0.098 * S,
        crystalH,
        rCrystal,
        rCore: rCrystal * 0.62,
        coreCenterY: stemTopY + crystalH * 0.48,
        rMaxBody,
        rRing1: rMaxBody + 0.044 * S,
        rRing2: rMaxBody + 0.072 * S,
        hasHaloRings: hasHaloRings ? 1 : 0,
        hasRunicCradle: hasRunicCradle ? 1 : 0
    });

    const matStone = makeMat('mat_purity_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'stone',
        aoMode: 'warm'
    });
    const matTrim = makeMat('mat_purity_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.76,
        metalness: 0.05,
        microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_purity_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRing = makeMat('mat_purity_ring', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matCore = makeMat('mat_purity_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.10,
        metalness: 0.10,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matShell = makeMat('mat_purity_shell', 'glass_clear', {
        color: pal.shell,
        roughness: 0.08,
        metalness: 0.14,
        transparent: true,
        opacity: 0.40,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matSeal = makeCanvasDecal('mat_purity_seal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#1E314A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E2B454';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#7DF3FF';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.68 : r * 0.26;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.30,
        metalness: 0.28,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_purity_stone) matByName.mat_purity_stone.color.set(p.stone);
        if (matByName.mat_purity_trim) matByName.mat_purity_trim.color.set(p.trim);
        if (matByName.mat_purity_metal) matByName.mat_purity_metal.color.set(p.metal);
        if (matByName.mat_purity_ring) matByName.mat_purity_ring.color.set(p.metal);
        if (matByName.mat_purity_shell) matByName.mat_purity_shell.color.set(p.shell);
        if (matByName.mat_purity_core) {
            matByName.mat_purity_core.color.set(cHex);
            setDayEmissive(matByName.mat_purity_core, cHex, 0.42);
            setNightEmissive(matByName.mat_purity_core, cHex, 1.45);
        }
        if (matByName.mat_purity_seal) {
            setDayEmissive(matByName.mat_purity_seal, cHex, 0.18);
            setNightEmissive(matByName.mat_purity_seal, cHex, 0.85);
        }
    });

    const makeOctagonPts = (apothem) => {
        const rVert = apothem / Math.cos(Math.PI / 8);
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i + 0.5) * (Math.PI / 4);
            pts.push([Math.cos(a) * rVert, Math.sin(a) * rVert]);
        }
        return pts;
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth), L.plinthH, 0.007 * S, {
        axis: 'y',
        bevelSegments: 2
    }));
    const plinthMesh = markNamedPart(makeMesh('purity_plinth_base', plinthGeo, matStone));
    plinthMesh.position.y = L.plinthH * 0.5;
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const inlayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rInlay), L.inlayH, 0.004 * S, {
        axis: 'y',
        bevelSegments: 2
    }));
    const inlayMesh = makeMesh('purity_plinth_inlay', inlayGeo, matTrim);
    inlayMesh.position.y = L.plinthH + L.inlayH * 0.5 - 0.004 * S;
    animGroup.add(inlayMesh);
    inlayGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH + L.inlayH - 0.008 * S],
        [L.rCollar * 1.06, L.plinthH + L.inlayH - 0.006 * S],
        [L.rCollar * 1.02, L.stemTopY - 0.004 * S],
        [L.rCollar * 0.84, L.stemTopY + 0.004 * S],
        [0, L.stemTopY + 0.004 * S]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('purity_plinth_collar', collarGeo, matMetal)));
    collarGeo.dispose();

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stemTopY - 0.008 * S],
        [L.rCrystal * 0.72, L.stemTopY - 0.008 * S],
        [L.rCrystal * 0.86, L.stemTopY + 0.026 * S],
        [L.rCrystal * 0.56, L.stemTopY + 0.026 * S],
        [0, L.stemTopY + 0.004 * S]
    ], 6));
    animGroup.add(makeMesh('purity_pedestal_stem', cupGeo, matMetal));
    cupGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.044 * S, 0.006 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`purity_plinth_foot_${i + 1}`, footGeo, matMetal);
        foot.position.set(Math.cos(a) * (L.rPlinth * 0.96), 0.012 * S, Math.sin(a) * (L.rPlinth * 0.96));
        foot.rotation.y = -a + Math.PI * 0.5;
        animGroup.add(foot);
    }
    footGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.034 * S, 0.014 * S, 0.004 * S, 2, 2.3));
    for (const [ci, ang] of [[1, Math.PI * 0.5], [2, Math.PI], [3, -Math.PI * 0.5]]) {
        const clasp = makeMesh(`purity_plinth_clasp_${ci}`, claspGeo, matMetal);
        clasp.position.set(Math.sin(ang) * (L.rPlinth + 0.003 * S), L.plinthH * 0.52, Math.cos(ang) * (L.rPlinth + 0.003 * S));
        clasp.rotation.y = ang;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    mountSurfaceDecal('purity_plinth_seal', plinthMesh, matSeal, [0.044 * S, 0.044 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion ? roleProfile.idleMotion.spinRpm : 12,
            spinAxis: 'y',
            bobAmpMeters: 0.010 * S,
            bobHz: 0.70
        }
    });
    markNamedPart(corePivot);

    const halfH = L.crystalH * 0.50;
    const makeCrystalGeo = (rad, hHalf) => {
        const raw = makeLatheProfile([
            [0, -hHalf],
            [rad * 0.56, -hHalf * 0.62],
            [rad, -hHalf * 0.14],
            [rad * 0.94, hHalf * 0.34],
            [rad * 0.44, hHalf * 0.78],
            [0, hHalf]
        ], 6);
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.18, 0.28);
    };

    const innerCoreGeo = makeCrystalGeo(L.rCore, halfH * 0.78);
    corePivot.add(markNamedPart(makeMesh('purity_inner_core', innerCoreGeo, matCore, false)));
    innerCoreGeo.dispose();

    const outerShellGeo = makeCrystalGeo(L.rCrystal, halfH);
    corePivot.add(markNamedPart(makeMesh('purity_outer_crystal', outerShellGeo, matShell, false)));
    outerShellGeo.dispose();

    const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCrystal * 0.72, -halfH * 0.44],
        [L.rCrystal * 1.05, -halfH * 0.36],
        [L.rCrystal * 1.05, -halfH * 0.24],
        [L.rCrystal * 0.72, -halfH * 0.18]
    ], 6));
    corePivot.add(makeMesh('purity_waist_collar', waistBandGeo, matMetal));
    waistBandGeo.dispose();

    const apexGeo = makeCrystalGeo(L.rCrystal * 0.24, halfH * 0.24);
    const apexMesh = makeMesh('purity_apex_spire', apexGeo, matCore, false);
    apexMesh.position.y = halfH * 0.88;
    corePivot.add(apexMesh);
    apexGeo.dispose();

    const shardGeo = makeCrystalGeo(L.rCrystal * 0.30, halfH * 0.36);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.18) * Math.PI + (rand() - 0.5) * 0.14;
        const tilt = 0.24 + (i % 2) * 0.10 + (rand() - 0.5) * 0.04;
        const shard = makeMesh(`purity_shoulder_shard_${i + 1}`, shardGeo, i % 2 === 0 ? matShell : matCore, false);
        shard.position.set(Math.cos(a) * L.rCrystal * 0.56, -halfH * (0.28 + (i % 2) * 0.08), Math.sin(a) * L.rCrystal * 0.56);
        shard.rotation.set(Math.sin(a) * tilt, -a, -Math.cos(a) * tilt);
        corePivot.add(shard);
    }
    shardGeo.dispose();

    const evalCrystalOuterR = (y) => {
        const yLocal = y - L.coreCenterY;
        const u = clamp((yLocal + halfH) / L.crystalH, 0, 1, 0.5);
        if (u < 0.20) return L.rCrystal * (0.35 + (u / 0.20) * 0.65);
        if (u < 0.68) return L.rCrystal * 1.02;
        return L.rCrystal * Math.max(0.28, 1.02 - ((u - 0.68) / 0.32) * 0.74);
    };

    if (hasRunicCradle) {
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const prongPts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const y = L.stemTopY - 0.008 * S + t * (L.crystalH * 0.62);
                const r = Math.max(L.rCollar * 0.88, evalCrystalOuterR(y) + 0.016 * S) + Math.sin(t * Math.PI) * 0.014 * S;
                prongPts.push([ca * r, y, sa * r]);
            }
            const prongGeo = makeTaperedTube(prongPts, [0.011 * S, 0.009 * S, 0.007 * S, 0.004 * S], 12, 6, { profile: 'd_trim' });
            animGroup.add(markNamedPart(makeMesh(`purity_cradle_prong_${i + 1}`, prongGeo, matMetal)));
            prongGeo.dispose();

            const midPt = prongPts[3];
            const knuckle = makeMesh(`purity_prong_gem_${i + 1}`, gemGeo, matCore, false);
            knuckle.position.set(midPt[0] + ca * 0.006 * S, midPt[1], midPt[2] + sa * 0.006 * S);
            knuckle.rotation.y = -ang;
            animGroup.add(knuckle);
        }
        gemGeo.dispose();

        const satConfigs = [
            { id: 1, x: 0.094 * S, z: 0.032 * S, h: 0.092 * S, r: 0.026 * S, rx: -0.18, rz: -0.26 },
            { id: 2, x: -0.088 * S, z: -0.044 * S, h: 0.076 * S, r: 0.022 * S, rx: 0.22, rz: 0.24 }
        ];
        for (const sc of satConfigs) {
            const satGeo = makeCrystalGeo(sc.r, sc.h * 0.5);
            const satMesh = makeMesh(`purity_satellite_shard_${sc.id}`, satGeo, matCore, false);
            satMesh.position.set(sc.x, L.plinthH + L.inlayH + sc.h * 0.34, sc.z);
            satMesh.rotation.set(sc.rx, sc.id * 0.8, sc.rz);
            animGroup.add(satMesh);
            satGeo.dispose();
        }
    }

    if (hasHaloRings) {
        const makeRingGeo = (rad, tubeR) => {
            const pts = [];
            const segs = 28;
            for (let i = 0; i < segs; i++) {
                const a = (i / segs) * Math.PI * 2;
                pts.push([Math.cos(a) * rad, 0, Math.sin(a) * rad]);
            }
            return bakeConvexEdgeHighlight(makeTaperedTube(pts, tubeR, segs, 6, { closed: true, profile: 'd_trim' }));
        };

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.38, 0, 0.24] });
        const ring1Geo = makeRingGeo(L.rRing1, 0.0075 * S);
        ring1Offset.add(markNamedPart(makeMesh('purity_halo_ring_1', ring1Geo, matRing)));
        ring1Geo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const orb = makeMesh(`orb_ring1_node_${i + 1}`, nodeGeo, i % 2 === 0 ? matCore : matMetal, false);
            orb.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            ring1Offset.add(orb);
        }

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -22, spinAxis: 'y' }
        });
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.34, 0, -0.28] });
        const ring2Geo = makeRingGeo(L.rRing2, 0.0055 * S);
        ring2Offset.add(markNamedPart(makeMesh('purity_halo_ring_2', ring2Geo, matRing)));
        ring2Geo.dispose();

        for (let i = 0; i < 2; i++) {
            const a = i * Math.PI + Math.PI * 0.25;
            const orb = makeMesh(`orb_ring2_node_${i + 1}`, nodeGeo, matCore, false);
            orb.position.set(Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2);
            ring2Offset.add(orb);
        }
        nodeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_purity_crystal', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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