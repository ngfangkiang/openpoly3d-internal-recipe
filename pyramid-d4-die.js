// Asset: pyramid_d4_die | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Four-sided tetrahedral tabletop RPG pyramid die with chamfered faces, 1-4 numeral decals, brass edge ribs, and velvet plinth.

export const meta = {
    id: 'pyramid_d4_die',
    name: 'Four-Sided Pyramid Die',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_die'],
    sceneTags: ['die', 'd4', 'pyramid', 'tetrahedron', 'boardgame', 'tabletop', 'rpg', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        edition: { type: 'select', group: 'style', default: 'royal_obsidian', options: ['royal_obsidian', 'ivory_gold', 'emerald_arcane', 'ruby_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pyramidPitch: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.03 },
        hasMetalFrame: { type: 'boolean', group: 'structure', default: true },
        hasDisplayPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Obsidian D4', values: { edition: 'royal_obsidian', accentColor: '', pyramidPitch: 1.0, hasMetalFrame: true, hasDisplayPlinth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Ivory Classic', values: { edition: 'ivory_gold', accentColor: '', pyramidPitch: 0.88, hasMetalFrame: false, hasDisplayPlinth: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Ruby Relic D4', values: { edition: 'ruby_brass', accentColor: '', pyramidPitch: 1.15, hasMetalFrame: true, hasDisplayPlinth: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Arcane Night Glow', values: { edition: 'emerald_arcane', accentColor: '#00E5FF', pyramidPitch: 1.06, hasMetalFrame: true, hasDisplayPlinth: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Framed Tabletop D4', values: { edition: 'ivory_gold', accentColor: '#FF9E2C', pyramidPitch: 0.94, hasMetalFrame: true, hasDisplayPlinth: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['polyhedral_d20_die', 'velvet_dice_rolling_tray', 'arcane_wooden_chess_king', 'tabletop_meeple_token_set'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, applyTexelUV,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const edition = pick(options.edition, ['royal_obsidian', 'ivory_gold', 'emerald_arcane', 'ruby_brass'], 'royal_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pyramidPitch = clamp(options.pyramidPitch, 0.85, 1.18, 1.0);
    const hasMetalFrame = options.hasMetalFrame !== undefined ? Boolean(options.hasMetalFrame) : true;
    const hasDisplayPlinth = options.hasDisplayPlinth !== undefined ? Boolean(options.hasDisplayPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ edition, accentColor, pyramidPitch, hasMetalFrame, hasDisplayPlinth, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: edition === 'ruby_brass' ? 'legendary' : edition === 'emerald_arcane' ? 'epic' : 'rare'
    });

    const PALETTES = {
        royal_obsidian: { body: '#272E3B', inlay: '#1B202A', metal: '#D4A24C', wood: '#6E4726', felt: '#7C2334', glow: '#00E5FF', ink: '#F5D68E' },
        ivory_gold: { body: '#F4ECDC', inlay: '#E6D9C0', metal: '#D4A24C', wood: '#8B5A32', felt: '#244A73', glow: '#FF9E2C', ink: '#4A331C' },
        emerald_arcane: { body: '#1F5C4A', inlay: '#143E32', metal: '#B8C4D0', wood: '#5A3A22', felt: '#2B233D', glow: '#38F2A6', ink: '#DFFCF0' },
        ruby_brass: { body: '#8E2436', inlay: '#661826', metal: '#E0AE52', wood: '#5C3820', felt: '#262C38', glow: '#FF4B7D', ink: '#FFE5B4' }
    };
    const pal = PALETTES[edition] || PALETTES.royal_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const edgeLen = 0.36 * S;
    const rBase = edgeLen / Math.sqrt(3);
    const rInBase = edgeLen / (2 * Math.sqrt(3));
    const dieH = edgeLen * Math.sqrt(2 / 3) * pyramidPitch;
    const plinthBaseH = hasDisplayPlinth ? 0.032 * S : 0;
    const plinthRimH = hasDisplayPlinth ? 0.024 * S : 0;
    const plinthFootH = hasDisplayPlinth ? 0.012 * S : 0;
    const plinthTotalH = plinthFootH + plinthBaseH + plinthRimH;
    const dieBaseY = hasDisplayPlinth ? plinthFootH + plinthBaseH + 0.004 * S : 0;

    const L = strictLayout({
        S,
        edgeLen,
        rBase,
        rInBase,
        dieH,
        bevelFrac: 0.068,
        plateDepth: 0.008 * S,
        rEdgeRib: 0.0075 * S,
        rCap: 0.026 * S,
        rPip: 0.011 * S,
        rPlinth: rBase * 1.24,
        plinthFootH,
        plinthBaseH,
        plinthRimH,
        plinthTotalH,
        dieBaseY
    });

    const matBody = makeMat('mat_die_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.18
    });
    const matInlay = makeMat('mat_face_inlay', 'secondary_trim', {
        color: pal.inlay, roughness: 0.56, metalness: 0.04, microKind: 'stone'
    });
    const matMetal = makeMat('mat_metal_trim', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matFelt = makeMat('mat_plinth_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matRune = makeMat('mat_rune_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.edition] || PALETTES.royal_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_die_body) matByName.mat_die_body.color.set(p.body);
        if (matByName.mat_face_inlay) matByName.mat_face_inlay.color.set(p.inlay);
        if (matByName.mat_metal_trim) matByName.mat_metal_trim.color.set(p.metal);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
        if (matByName.mat_plinth_felt) matByName.mat_plinth_felt.color.set(p.felt);
        if (matByName.mat_rune_core) {
            matByName.mat_rune_core.color.set(g);
            setDayEmissive(matByName.mat_rune_core, g, 0.32);
            setNightEmissive(matByName.mat_rune_core, g, 1.45);
        }
    });

    const dieGroup = makeGroup('d4_die_assembly');
    dieGroup.position.set(0, L.dieBaseY, 0);
    animGroup.add(dieGroup);

    const verts = [
        new THREE.Vector3(0, 0, -L.rBase),
        new THREE.Vector3(-L.edgeLen * 0.5, 0, L.rInBase),
        new THREE.Vector3(L.edgeLen * 0.5, 0, L.rInBase),
        new THREE.Vector3(0, L.dieH, 0)
    ];
    const vertNums = [1, 2, 3, 4];
    const centroid = new THREE.Vector3()
        .add(verts[0]).add(verts[1]).add(verts[2]).add(verts[3])
        .multiplyScalar(0.25);

    const rawFaces = [
        [1, 2, 3],
        [2, 0, 3],
        [0, 1, 3],
        [0, 2, 1]
    ];

    const faces = rawFaces.map(([ia, ib, ic]) => {
        const va = verts[ia], vb = verts[ib], vc = verts[ic];
        const fc = new THREE.Vector3().add(va).add(vb).add(vc).multiplyScalar(1 / 3);
        const n = new THREE.Vector3().subVectors(vb, va).cross(new THREE.Vector3().subVectors(vc, va));
        if (n.dot(new THREE.Vector3().subVectors(fc, centroid)) < 0) return [ib, ia, ic];
        return [ia, ib, ic];
    });

    const cornerPt = (fi, vi) => {
        const f = faces[fi];
        const others = f.filter((idx) => idx !== vi);
        const vu = verts[vi], vo1 = verts[others[0]], vo2 = verts[others[1]];
        const b = L.bevelFrac;
        return new THREE.Vector3(
            vu.x * (1 - 2 * b) + (vo1.x + vo2.x) * b,
            vu.y * (1 - 2 * b) + (vo1.y + vo2.y) * b,
            vu.z * (1 - 2 * b) + (vo1.z + vo2.z) * b
        );
    };

    const positions = [];
    const pushOutwardTri = (pA, pB, pC) => {
        const e1 = new THREE.Vector3().subVectors(pB, pA);
        const e2 = new THREE.Vector3().subVectors(pC, pA);
        const n = new THREE.Vector3().crossVectors(e1, e2);
        const tc = new THREE.Vector3().add(pA).add(pB).add(pC).multiplyScalar(1 / 3);
        if (n.dot(new THREE.Vector3().subVectors(tc, centroid)) >= 0) {
            positions.push(pA.x, pA.y, pA.z, pB.x, pB.y, pB.z, pC.x, pC.y, pC.z);
        } else {
            positions.push(pA.x, pA.y, pA.z, pC.x, pC.y, pC.z, pB.x, pB.y, pB.z);
        }
    };

    for (let fi = 0; fi < 4; fi++) {
        const [ia, ib, ic] = faces[fi];
        pushOutwardTri(cornerPt(fi, ia), cornerPt(fi, ib), cornerPt(fi, ic));
    }

    const edges = [[0, 1], [1, 2], [2, 0], [0, 3], [1, 3], [2, 3]];
    for (const [u, v] of edges) {
        const adj = [];
        for (let fi = 0; fi < 4; fi++) {
            if (faces[fi].includes(u) && faces[fi].includes(v)) adj.push(fi);
        }
        const p1u = cornerPt(adj[0], u), p1v = cornerPt(adj[0], v);
        const p2u = cornerPt(adj[1], u), p2v = cornerPt(adj[1], v);
        pushOutwardTri(p1u, p2u, p2v);
        pushOutwardTri(p1u, p2v, p1v);
    }

    for (let vi = 0; vi < 4; vi++) {
        const inc = [];
        for (let fi = 0; fi < 4; fi++) {
            if (faces[fi].includes(vi)) inc.push(cornerPt(fi, vi));
        }
        pushOutwardTri(inc[0], inc[1], inc[2]);
    }

    const rawBodyGeo = new THREE.BufferGeometry();
    rawBodyGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    const bodyGeo = applyTexelUV(bakeConvexEdgeHighlight(makeFaceted(rawBodyGeo, true), 0.14, 0.35));
    dieGroup.add(markNamedPart(makeMesh('d4_core_body', bodyGeo, matBody)));
    bodyGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', dieGroup, [0, L.dieH * 0.34, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });
    const innerCrystalGeo = makeFaceted(makeLatheProfile([
        [0, -0.042 * S], [0.030 * S, 0], [0, 0.052 * S]
    ], 6), true);
    corePivot.add(markNamedPart(makeMesh('d4_arcane_core', innerCrystalGeo, matRune, false)));
    innerCrystalGeo.dispose();

    const basisMat = new THREE.Matrix4();
    for (let fi = 0; fi < 4; fi++) {
        const [ia, ib, ic] = faces[fi];
        const pA = cornerPt(fi, ia);
        const pB = cornerPt(fi, ib);
        const pC = cornerPt(fi, ic);
        const fc = new THREE.Vector3().add(pA).add(pB).add(pC).multiplyScalar(1 / 3);
        const n = new THREE.Vector3().subVectors(pB, pA).cross(new THREE.Vector3().subVectors(pC, pA)).normalize();
        const tx = new THREE.Vector3().subVectors(pB, pA).normalize();
        const ty = new THREE.Vector3().crossVectors(n, tx).normalize();

        const shrink = 0.84;
        const pts2D = [pA, pB, pC].map((pt) => {
            const d = new THREE.Vector3().subVectors(pt, fc).multiplyScalar(shrink);
            return [d.dot(tx), d.dot(ty)];
        });

        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (const [px, py] of pts2D) {
            if (px < minX) minX = px;
            if (px > maxX) maxX = px;
            if (py < minY) minY = py;
            if (py > maxY) maxY = py;
        }
        const plateW = maxX - minX;
        const plateH = maxY - minY;

        const faceHost = makeGroup(`d4_face_host_${fi + 1}`);
        const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts2D, L.plateDepth, 0.0028 * S, {
            axis: 'z', cornerRadius: 0.010 * S, cornerSegments: 4, bevelSegments: 3
        }), 0.10, 0.40);
        const plateMesh = markNamedPart(makeMesh(`d4_face_plate_${fi + 1}`, plateGeo, matInlay));
        plateMesh.position.set(0, 0, L.plateDepth * 0.35);
        faceHost.add(plateMesh);
        plateGeo.dispose();

        const numTop = String(vertNums[ic]);
        const numLeft = String(vertNums[ia]);
        const numRight = String(vertNums[ib]);
        const decalMat = makeCanvasDecal(`mat_d4_face_decal_${fi + 1}`, (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            const apex = [w * 0.5, h * 0.06];
            const botL = [w * 0.06, h * 0.94];
            const botR = [w * 0.94, h * 0.94];

            ctx.strokeStyle = pal.metal;
            ctx.lineWidth = Math.max(4, w * 0.018);
            ctx.beginPath();
            ctx.moveTo(apex[0], apex[1]);
            ctx.lineTo(botR[0], botR[1]);
            ctx.lineTo(botL[0], botL[1]);
            ctx.closePath();
            ctx.stroke();

            ctx.strokeStyle = pal.ink;
            ctx.globalAlpha = 0.45;
            ctx.lineWidth = Math.max(2, w * 0.008);
            ctx.beginPath();
            ctx.moveTo(w * 0.5, h * 0.16);
            ctx.lineTo(w * 0.85, h * 0.87);
            ctx.lineTo(w * 0.15, h * 0.87);
            ctx.closePath();
            ctx.stroke();
            ctx.globalAlpha = 1.0;

            ctx.fillStyle = pal.metal;
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.63, w * 0.055, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = glowHex;
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.63, w * 0.024, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = pal.ink;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = `700 ${Math.round(w * 0.17)}px Georgia, serif`;

            ctx.save();
            ctx.translate(w * 0.5, h * 0.32);
            ctx.fillText(numTop, 0, 0, w * 0.24);
            ctx.restore();

            ctx.save();
            ctx.translate(w * 0.29, h * 0.78);
            ctx.rotate((2 * Math.PI) / 3);
            ctx.fillText(numLeft, 0, 0, w * 0.24);
            ctx.restore();

            ctx.save();
            ctx.translate(w * 0.71, h * 0.78);
            ctx.rotate((-2 * Math.PI) / 3);
            ctx.fillText(numRight, 0, 0, w * 0.24);
            ctx.restore();
        }, {
            width: 512, height: 512, roughness: 0.42, metalness: 0.12, alphaTest: 0.25,
            emissive: glowHex, dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
        });

        faceHost.updateMatrixWorld(true);
        mountSurfaceDecal(`d4_face_numerals_${fi + 1}`, plateMesh, decalMat, [plateW * 0.94, plateH * 0.94], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: false, parent: faceHost
        });

        basisMat.makeBasis(tx, ty, n);
        faceHost.position.copy(fc);
        faceHost.quaternion.setFromRotationMatrix(basisMat);
        dieGroup.add(faceHost);
    }

    const pipGeo = makeFaceted(makeLatheProfile([
        [0, -L.rPip * 0.45], [L.rPip, 0], [L.rPip * 0.68, L.rPip * 0.55], [0, L.rPip * 0.72]
    ], 12), true);
    const upY = new THREE.Vector3(0, 1, 0);

    edges.forEach(([u, v], ei) => {
        const adj = [];
        for (let fi = 0; fi < 4; fi++) {
            if (faces[fi].includes(u) && faces[fi].includes(v)) adj.push(fi);
        }
        const mU = new THREE.Vector3().addVectors(cornerPt(adj[0], u), cornerPt(adj[1], u)).multiplyScalar(0.5);
        const mV = new THREE.Vector3().addVectors(cornerPt(adj[0], v), cornerPt(adj[1], v)).multiplyScalar(0.5);
        const mid = new THREE.Vector3().addVectors(mU, mV).multiplyScalar(0.5);
        const outN = new THREE.Vector3().subVectors(mid, centroid).normalize();

        const pip = makeMesh(`d4_edge_pip_${ei + 1}`, pipGeo, matRune, false);
        pip.position.copy(mid).addScaledVector(outN, hasMetalFrame ? 0.005 * S : 0.001 * S);
        pip.quaternion.setFromUnitVectors(upY, outN);
        dieGroup.add(pip);

        if (hasMetalFrame) {
            const p0 = new THREE.Vector3().lerpVectors(mU, mV, 0.06).addScaledVector(outN, 0.0015 * S);
            const p1 = mid.clone().addScaledVector(outN, 0.003 * S);
            const p2 = new THREE.Vector3().lerpVectors(mU, mV, 0.94).addScaledVector(outN, 0.0015 * S);
            const ribGeo = makeTaperedTube(
                [[p0.x, p0.y, p0.z], [p1.x, p1.y, p1.z], [p2.x, p2.y, p2.z]],
                [L.rEdgeRib * 0.85, L.rEdgeRib, L.rEdgeRib * 0.85],
                10, 6, { profile: 'd_trim', normalHint: [outN.x, outN.y, outN.z] }
            );
            dieGroup.add(markNamedPart(makeMesh(`d4_edge_rib_${ei + 1}`, ribGeo, matMetal)));
            ribGeo.dispose();
        }
    });
    pipGeo.dispose();

    const apexGemGeo = makeFaceted(makeLatheProfile([
        [0, -0.006 * S], [0.018 * S, 0.006 * S], [0.011 * S, 0.018 * S], [0, 0.024 * S]
    ], 12), true);
    const apexCenter = new THREE.Vector3();
    let apexCount = 0;
    for (let fi = 0; fi < 4; fi++) {
        if (faces[fi].includes(3)) {
            apexCenter.add(cornerPt(fi, 3));
            apexCount++;
        }
    }
    apexCenter.multiplyScalar(1 / apexCount);
    const apexGem = markNamedPart(makeMesh('d4_apex_gem', apexGemGeo, matRune, false));
    apexGem.position.set(apexCenter.x, apexCenter.y + (hasMetalFrame ? 0.014 * S : 0.001 * S), apexCenter.z);
    dieGroup.add(apexGem);
    apexGemGeo.dispose();

    if (hasMetalFrame) {
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S], [L.rCap, -0.008 * S], [L.rCap * 0.88, 0.006 * S], [L.rCap * 0.45, 0.015 * S], [0, 0.017 * S]
        ], 12), 0.12, 0.35);
        for (let vi = 0; vi < 4; vi++) {
            const cPos = new THREE.Vector3();
            let cnt = 0;
            for (let fi = 0; fi < 4; fi++) {
                if (faces[fi].includes(vi)) {
                    cPos.add(cornerPt(fi, vi));
                    cnt++;
                }
            }
            cPos.multiplyScalar(1 / cnt);
            const cNorm = new THREE.Vector3().subVectors(cPos, centroid).normalize();
            const cap = markNamedPart(makeMesh(`d4_corner_cap_${vi + 1}`, capGeo, matMetal));
            cap.position.copy(cPos).addScaledVector(cNorm, 0.001 * S);
            cap.quaternion.setFromUnitVectors(upY, cNorm);
            dieGroup.add(cap);
        }
        capGeo.dispose();
    }

    if (hasDisplayPlinth) {
        const hexPts = (radius) => {
            const pts = [];
            for (let i = 0; i < 6; i++) {
                const a = (i * Math.PI) / 3 + Math.PI / 6;
                pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
            }
            return pts;
        };

        const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(L.rPlinth), L.plinthBaseH, 0.005 * S, {
            axis: 'y', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2
        }), 0.08, 0.45);
        const plinthBase = markNamedPart(makeMesh('plinth_base', baseGeo, matWood));
        plinthBase.position.set(0, L.plinthFootH + L.plinthBaseH * 0.5, 0);
        animGroup.add(plinthBase);
        baseGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts(L.rPlinth * 0.92), L.plinthRimH, 0.004 * S, {
            axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2, holes: [hexPts(L.rPlinth * 0.78).reverse()]
        }), 0.08, 0.45);
        const plinthRim = markNamedPart(makeMesh('plinth_rim', rimGeo, matWood));
        plinthRim.position.set(0, L.plinthFootH + L.plinthBaseH + L.plinthRimH * 0.5, 0);
        animGroup.add(plinthRim);
        rimGeo.dispose();

        const feltGeo = makeBeveledExtrude(hexPts(L.rPlinth * 0.79), 0.010 * S, 0.002 * S, {
            axis: 'y', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 2
        });
        const plinthFelt = markNamedPart(makeMesh('plinth_felt', feltGeo, matFelt));
        plinthFelt.position.set(0, L.plinthFootH + L.plinthBaseH + 0.004 * S, 0);
        animGroup.add(plinthFelt);
        feltGeo.dispose();

        const footGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.026 * S, L.plinthFootH * 0.55], [0.018 * S, L.plinthFootH + 0.006 * S], [0, L.plinthFootH + 0.006 * S]
        ], 10);
        for (let i = 0; i < 3; i++) {
            const a = (i * 2 * Math.PI) / 3 + Math.PI / 6;
            const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matMetal);
            foot.position.set(Math.cos(a) * L.rPlinth * 0.74, 0, Math.sin(a) * L.rPlinth * 0.74);
            animGroup.add(foot);
        }
        footGeo.dispose();

        const rivetGeo = makeLatheProfile([
            [0, 0], [0.008 * S, 0], [0.007 * S, 0.005 * S], [0, 0.007 * S]
        ], 8);
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 + Math.PI / 6;
            const rivet = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matMetal);
            rivet.position.set(Math.cos(a) * L.rPlinth * 0.85, L.plinthTotalH - 0.001 * S, Math.sin(a) * L.rPlinth * 0.85);
            animGroup.add(rivet);
        }
        rivetGeo.dispose();

        const plaqueZ = L.rPlinth * Math.cos(Math.PI / 6) + 0.003 * S;
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.024 * S, 0.010 * S, 0.003 * S, 2, 2.4));
        const plaqueMesh = markNamedPart(makeMesh('plinth_nameplate', plaqueGeo, matMetal));
        plaqueMesh.position.set(0, L.plinthFootH + L.plinthBaseH * 0.54, plaqueZ);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        const plaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = '#3B2814';
            ctx.lineWidth = 6;
            ctx.strokeRect(10, 10, w - 20, h - 20);
            ctx.fillStyle = '#2A1B0C';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = '700 44px Georgia, serif';
            ctx.fillText('D4 · PYRAMID', w * 0.5, h * 0.52, w - 36);
        }, { width: 512, height: 128, roughness: 0.34, metalness: 0.35, alphaTest: 0.25 });

        animGroup.updateMatrixWorld(true);
        mountSurfaceDecal('plinth_nameplate_text', plaqueMesh, plaqueDecal, [0.108 * S, 0.018 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: false, parent: animGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.dieBaseY + L.dieH * 0.40, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_d4_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}