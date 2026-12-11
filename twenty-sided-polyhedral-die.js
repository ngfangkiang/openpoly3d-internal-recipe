// Asset: twenty_sided_polyhedral_die | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)
// Artisan icosahedral RPG d20 with 20 opposite-sum-21 beveled numbered facets, filigree frame & optional display cradle.

export const meta = {
    id: 'twenty_sided_polyhedral_die',
    name: 'Twenty-Sided Polyhedral Die',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_game_piece', 'rollable_die'],
    sceneTags: ['d20', 'dice', 'polyhedral', 'icosahedron', 'boardgame', 'rpg', 'tabletop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_amethyst', options: ['royal_amethyst', 'dragon_ruby', 'emerald_jade', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hasMetalFiligree: { type: 'boolean', group: 'structure', default: true },
        hasDisplayCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Amethyst D20', values: { colorway: 'royal_amethyst', accentColor: '', hasMetalFiligree: true, hasDisplayCradle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Emerald D20', values: { colorway: 'emerald_jade', accentColor: '', hasMetalFiligree: false, hasDisplayCradle: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Dragon Ruby D20', values: { colorway: 'dragon_ruby', accentColor: '', hasMetalFiligree: true, hasDisplayCradle: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Runic Arcane Night D20', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', hasMetalFiligree: true, hasDisplayCradle: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Loose Filigree Ruby D20', values: { colorway: 'dragon_ruby', accentColor: '#FF9E2C', hasMetalFiligree: true, hasDisplayCradle: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tabletop_dice_tower', 'velvet_dice_rolling_tray', 'wooden_chess_knight', 'arcane_spell_tracker_token'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_amethyst', 'dragon_ruby', 'emerald_jade', 'obsidian_gold'], 'royal_amethyst');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hasMetalFiligree = options.hasMetalFiligree !== undefined ? Boolean(options.hasMetalFiligree) : true;
    const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, hasMetalFiligree, hasDisplayCradle, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        royal_amethyst: { core: '#3D246C', facet: '#5E38A8', metal: '#D4A24C', ink: '#FFF2C6', glow: '#A371F7', velvet: '#4A1F38', wood: '#6E4726' },
        dragon_ruby: { core: '#5E1824', facet: '#A62337', metal: '#E0AE52', ink: '#FFF4D4', glow: '#FF5A4E', velvet: '#2C2233', wood: '#5A3A22' },
        emerald_jade: { core: '#164536', facet: '#237A5B', metal: '#C8D4DE', ink: '#F5FBFF', glow: '#38E8A5', velvet: '#1D332B', wood: '#7C5332' },
        obsidian_gold: { core: '#242933', facet: '#343B48', metal: '#E6B84C', ink: '#FFE599', glow: '#00E5FF', velvet: '#3A1E28', wood: '#4D3320' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_amethyst;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDie = 0.215 * S;
    const rIn = rDie * Math.sqrt((5 + 2 * Math.sqrt(5)) / 15);
    const edgeLen = rDie * (4 / Math.sqrt(10 + 2 * Math.sqrt(5)));
    const triInR = edgeLen / (2 * Math.sqrt(3));
    const cradleH = hasDisplayCradle ? 0.068 * S : 0;
    const cradleBedY = hasDisplayCradle ? 0.056 * S : 0;

    const L = strictLayout({
        S,
        rDie,
        rIn,
        edgeLen,
        triInR,
        facetThick: 0.014 * S,
        facetBevel: 0.003 * S,
        decalSize: triInR * 1.48,
        rVertexCap: 0.022 * S,
        rEdgeRib: 0.0075 * S,
        cradleH,
        cradleBedY,
        rCradle: rDie * 1.12,
        dieCenterY: hasDisplayCradle ? (cradleBedY + rIn - 0.002 * S) : rIn
    });

    const matCore = makeMat('mat_die_core', 'primary_surface', {
        color: pal.core, roughness: 0.56, metalness: 0.05, microKind: 'stone',
        aoMode: 'warm', aoAxis: 'radial', aoBottom: 0.78, aoTop: 1.0
    });
    const matFacet = makeMat('mat_die_facet', 'secondary_trim', {
        color: pal.facet, roughness: 0.16, metalness: 0.10,
        hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.12,
        aoMode: 'warm', aoAxis: 'uniform'
    });
    const matMetal = makeMat('mat_die_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_cradle_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_cradle_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_die_gem', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const buildNumeralDecalMat = (num) => {
        const isCrit = num === 20;
        const isFumble = num === 1;
        const label = String(num);
        const needsDot = num === 6 || num === 9;
        return makeCanvasDecal(`mat_die_num_${num}`, (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            const cx = w * 0.5;
            const cy = h * 0.5;
            const rOuter = w * 0.44;

            ctx.strokeStyle = pal.ink;
            ctx.lineWidth = isCrit ? w * 0.032 : w * 0.018;
            ctx.beginPath();
            ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
            ctx.stroke();

            if (isCrit) {
                ctx.strokeStyle = glowHex;
                ctx.lineWidth = w * 0.016;
                ctx.beginPath();
                ctx.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
                ctx.stroke();
                for (let k = 0; k < 8; k++) {
                    const a = (k * Math.PI) / 4;
                    ctx.beginPath();
                    ctx.moveTo(cx + Math.cos(a) * rOuter * 0.86, cy + Math.sin(a) * rOuter * 0.86);
                    ctx.lineTo(cx + Math.cos(a) * rOuter * 0.99, cy + Math.sin(a) * rOuter * 0.99);
                    ctx.stroke();
                }
            } else if (isFumble) {
                ctx.strokeStyle = pal.ink;
                ctx.lineWidth = w * 0.016;
                ctx.beginPath();
                ctx.moveTo(cx, cy - rOuter * 0.86);
                ctx.lineTo(cx + rOuter * 0.86, cy);
                ctx.lineTo(cx, cy + rOuter * 0.86);
                ctx.lineTo(cx - rOuter * 0.86, cy);
                ctx.closePath();
                ctx.stroke();
            }

            ctx.fillStyle = pal.ink;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const fontPx = label.length > 1 ? Math.round(w * 0.42) : Math.round(w * 0.48);
            ctx.font = `900 ${fontPx}px Georgia, serif`;
            ctx.fillText(label, cx, cy + (needsDot ? -w * 0.03 : w * 0.02), w * 0.72);

            if (needsDot) {
                ctx.beginPath();
                ctx.arc(cx, cy + w * 0.25, w * 0.042, 0, Math.PI * 2);
                ctx.fill();
            }
        }, {
            size: 256,
            clipCircle: true,
            alphaTest: 0.35,
            roughness: 0.22,
            metalness: 0.42,
            emissive: glowHex,
            emissiveIntensity: nightMode ? (isCrit ? 1.55 : 1.15) : (isCrit ? 0.22 : 0.06),
            dayEmissive: glowHex,
            dayEmissiveIntensity: isCrit ? 0.22 : 0.06,
            nightEmissive: glowHex,
            nightEmissiveIntensity: isCrit ? 1.55 : 1.15,
            nightUseAccent: true
        });
    };

    const plaqueDecalMat = makeCanvasDecal('mat_cradle_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#241B14';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = h * 0.08;
        ctx.strokeRect(h * 0.08, h * 0.08, w - h * 0.16, h - h * 0.16);
        ctx.fillStyle = pal.ink;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = `700 ${Math.round(h * 0.46)}px Georgia, serif`;
        ctx.fillText('NAT 20', w * 0.5, h * 0.52, w * 0.80);
    }, {
        width: 256,
        height: 96,
        alphaTest: 0.35,
        roughness: 0.30,
        metalness: 0.40,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.05,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_amethyst;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_die_core) matByName.mat_die_core.color.set(p.core);
        if (matByName.mat_die_facet) matByName.mat_die_facet.color.set(p.facet);
        if (matByName.mat_die_metal) matByName.mat_die_metal.color.set(p.metal);
        if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.wood);
        if (matByName.mat_cradle_velvet) matByName.mat_cradle_velvet.color.set(p.velvet);
        if (matByName.mat_die_gem) {
            matByName.mat_die_gem.color.set(g);
            setDayEmissive(matByName.mat_die_gem, g, 0.28);
            setNightEmissive(matByName.mat_die_gem, g, 1.50);
        }
        for (let n = 1; n <= 20; n++) {
            const m = matByName[`mat_die_num_${n}`];
            if (m) {
                setDayEmissive(m, g, n === 20 ? 0.22 : 0.06);
                setNightEmissive(m, g, n === 20 ? 1.55 : 1.15);
            }
        }
        if (matByName.mat_cradle_plaque_decal) {
            setDayEmissive(matByName.mat_cradle_plaque_decal, g, 0.05);
            setNightEmissive(matByName.mat_cradle_plaque_decal, g, 0.95);
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.dieCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-360, 360], y: [-360, 360], z: [-360, 360] }
    });

    const rawIco = new THREE.IcosahedronGeometry(L.rDie, 0);
    const posAttr = rawIco.attributes.position;

    const face0A = new THREE.Vector3().fromBufferAttribute(posAttr, 0);
    const face0B = new THREE.Vector3().fromBufferAttribute(posAttr, 1);
    const face0C = new THREE.Vector3().fromBufferAttribute(posAttr, 2);
    const face0Norm = new THREE.Vector3().subVectors(face0B, face0A).cross(new THREE.Vector3().subVectors(face0C, face0A)).normalize();
    const qFlat = new THREE.Quaternion().setFromUnitVectors(face0Norm, new THREE.Vector3(0, 1, 0));

    const v0Flat = face0A.clone().applyQuaternion(qFlat);
    const yawAlign = Math.atan2(v0Flat.x, -v0Flat.z);
    const qYaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -yawAlign);
    const qAlign = qYaw.multiply(qFlat);
    rawIco.applyQuaternion(qAlign);

    const faces = [];
    const uniqueVerts = [];
    const edgeSet = new Map();

    const findOrAddVert = (v) => {
        for (let i = 0; i < uniqueVerts.length; i++) {
            if (uniqueVerts[i].distanceToSquared(v) < 1e-6) return i;
        }
        uniqueVerts.push(v.clone());
        return uniqueVerts.length - 1;
    };

    for (let f = 0; f < posAttr.count; f += 3) {
        const a = new THREE.Vector3().fromBufferAttribute(posAttr, f);
        const b = new THREE.Vector3().fromBufferAttribute(posAttr, f + 1);
        const c = new THREE.Vector3().fromBufferAttribute(posAttr, f + 2);
        const centroid = new THREE.Vector3().add(a).add(b).add(c).multiplyScalar(1 / 3);
        const normal = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a)).normalize();
        if (normal.dot(centroid) < 0) normal.negate();
        const ia = findOrAddVert(a);
        const ib = findOrAddVert(b);
        const ic = findOrAddVert(c);
        for (const [u, w] of [[ia, ib], [ib, ic], [ic, ia]]) {
            const key = u < w ? `${u}_${w}` : `${w}_${u}`;
            if (!edgeSet.has(key)) edgeSet.set(key, [u, w]);
        }
        faces.push({ verts: [a, b, c], centroid, normal, num: 0 });
    }

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(rawIco), 0.14, 0.25);
    const coreMesh = markNamedPart(makeMesh('die_core_body', coreGeo, matCore));
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const oppositeIdx = new Array(faces.length).fill(-1);
    for (let i = 0; i < faces.length; i++) {
        for (let j = 0; j < faces.length; j++) {
            if (i !== j && faces[i].normal.dot(faces[j].normal) < -0.98) {
                oppositeIdx[i] = j;
                break;
            }
        }
    }

    let topFaceIdx = 0;
    for (let i = 1; i < faces.length; i++) {
        if (faces[i].normal.y > faces[topFaceIdx].normal.y) topFaceIdx = i;
    }
    faces[topFaceIdx].num = 20;
    faces[oppositeIdx[topFaceIdx]].num = 1;

    const adjTop = [];
    for (let i = 0; i < faces.length; i++) {
        if (faces[i].num === 0 && faces[i].normal.y > 0.65) adjTop.push(i);
    }
    adjTop.sort((i, j) => Math.atan2(faces[i].normal.x, faces[i].normal.z) - Math.atan2(faces[j].normal.x, faces[j].normal.z));
    const upperNums = [2, 8, 14];
    for (let k = 0; k < adjTop.length && k < 3; k++) {
        const idx = adjTop[k];
        faces[idx].num = upperNums[k];
        faces[oppositeIdx[idx]].num = 21 - upperNums[k];
    }

    const remainingPairs = [];
    const seenPair = new Set();
    for (let i = 0; i < faces.length; i++) {
        if (faces[i].num !== 0 || seenPair.has(i)) continue;
        const opp = oppositeIdx[i];
        seenPair.add(i);
        seenPair.add(opp);
        const primary = faces[i].normal.y >= faces[opp].normal.y ? i : opp;
        remainingPairs.push(primary);
    }
    remainingPairs.sort((i, j) => Math.atan2(faces[i].normal.x, faces[i].normal.z) - Math.atan2(faces[j].normal.x, faces[j].normal.z));
    const eqNums = [12, 18, 4, 16, 6, 10];
    for (let k = 0; k < remainingPairs.length && k < eqNums.length; k++) {
        const idx = remainingPairs[k];
        faces[idx].num = eqNums[k];
        faces[oppositeIdx[idx]].num = 21 - eqNums[k];
    }

    const worldUp = new THREE.Vector3(0, 1, 0);
    const basisMat = new THREE.Matrix4();

    for (let i = 0; i < faces.length; i++) {
        const f = faces[i];
        const N = f.normal;
        let upDir;
        if (N.y > 0.98) {
            upDir = new THREE.Vector3(0, 0, -1);
        } else if (N.y < -0.98) {
            upDir = new THREE.Vector3(0, 0, 1);
        } else {
            upDir = worldUp.clone().addScaledVector(N, -N.y).normalize();
        }
        const rightDir = new THREE.Vector3().crossVectors(upDir, N).normalize();
        basisMat.makeBasis(rightDir, upDir, N);

        const pts2D = f.verts.map((v) => {
            const d = v.clone().sub(f.centroid);
            return [d.dot(rightDir) * 0.83, d.dot(upDir) * 0.83];
        });
        const cross2 = (pts2D[1][0] - pts2D[0][0]) * (pts2D[2][1] - pts2D[0][1]) - (pts2D[1][1] - pts2D[0][1]) * (pts2D[2][0] - pts2D[0][0]);
        if (cross2 < 0) {
            const tmp = pts2D[1];
            pts2D[1] = pts2D[2];
            pts2D[2] = tmp;
        }

        const facetGroup = makeGroup(`die_facet_group_${f.num}`);
        const tileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts2D, L.facetThick, L.facetBevel, {
            axis: 'z',
            cornerRadius: 0.008 * S,
            cornerSegments: 2,
            bevelSegments: 2
        }), 0.12, 0.28);
        const tileMesh = makeMesh(`die_facet_${f.num}`, tileGeo, matFacet);
        if (f.num === 20) markNamedPart(tileMesh);
        facetGroup.add(tileMesh);
        tileGeo.dispose();

        const decalMat = buildNumeralDecalMat(f.num);
        mountSurfaceDecal(`die_numeral_${f.num}`, tileMesh, decalMat, [L.decalSize, L.decalSize], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: facetGroup
        });

        facetGroup.position.copy(f.centroid);
        facetGroup.quaternion.setFromRotationMatrix(basisMat);
        corePivot.add(facetGroup);
    }

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S],
        [L.rVertexCap, -0.006 * S],
        [L.rVertexCap * 0.82, 0.005 * S],
        [L.rVertexCap * 0.36, 0.011 * S],
        [0, 0.013 * S]
    ], 5), 0.14, 0.25);

    for (let i = 0; i < uniqueVerts.length; i++) {
        const v = uniqueVerts[i];
        const vNorm = v.clone().normalize();
        const capMesh = makeMesh(`die_vertex_cap_${i + 1}`, capGeo, matMetal);
        capMesh.position.copy(v);
        capMesh.quaternion.setFromUnitVectors(worldUp, vNorm);
        corePivot.add(capMesh);
    }
    capGeo.dispose();

    if (hasMetalFiligree) {
        let edgeIdx = 0;
        for (const [u, w] of edgeSet.values()) {
            edgeIdx += 1;
            const pA = uniqueVerts[u];
            const pB = uniqueVerts[w];
            makeStrutBetween(
                `die_edge_rib_${edgeIdx}`,
                [pA.x, pA.y, pA.z],
                [pB.x, pB.y, pB.z],
                L.rEdgeRib,
                matMetal,
                { embed: 0.006 * S, radialSeg: 6, parent: corePivot }
            );
        }
    }

    let cradleGroup = null;
    if (hasDisplayCradle) {
        cradleGroup = makeGroup('die_display_cradle');
        animGroup.add(cradleGroup);

        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rCradle * 1.06, 0],
            [L.rCradle * 1.06, 0.016 * S],
            [L.rCradle * 0.96, 0.028 * S],
            [L.rCradle * 0.92, L.cradleH],
            [L.rCradle * 0.78, L.cradleH],
            [L.rCradle * 0.72, L.cradleBedY - 0.004 * S],
            [0, L.cradleBedY - 0.004 * S]
        ], 8), 0.10, 0.30);
        const plinthMesh = markNamedPart(makeMesh('cradle_plinth_base', plinthGeo, matWood));
        plinthMesh.rotation.y = Math.PI / 8;
        cradleGroup.add(plinthMesh);
        plinthGeo.dispose();

        const velvetGeo = makeLatheProfile([
            [0, L.cradleBedY - 0.010 * S],
            [L.rCradle * 0.73, L.cradleBedY - 0.010 * S],
            [L.rCradle * 0.71, L.cradleBedY],
            [0, L.cradleBedY + 0.002 * S]
        ], 16);
        const velvetMesh = markNamedPart(makeMesh('cradle_velvet_pad', velvetGeo, matVelvet));
        cradleGroup.add(velvetMesh);
        velvetGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCradle * 0.76, L.cradleH - 0.004 * S],
            [L.rCradle * 0.94, L.cradleH - 0.004 * S],
            [L.rCradle * 0.95, L.cradleH + 0.008 * S],
            [L.rCradle * 0.78, L.cradleH + 0.008 * S]
        ], 8), 0.14, 0.25);
        const rimMesh = makeMesh('cradle_brass_rim', rimGeo, matMetal);
        rimMesh.rotation.y = Math.PI / 8;
        cradleGroup.add(rimMesh);
        rimGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI) * 0.5 + Math.PI * 0.25;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const pBase = [c * L.rCradle * 0.84, L.cradleH, s * L.rCradle * 0.84];
            const pMid = [c * L.rCradle * 0.94, L.cradleH + 0.052 * S, s * L.rCradle * 0.94];
            const pTip = [c * (L.rDie + 0.010 * S), L.cradleH + 0.088 * S, s * (L.rDie + 0.010 * S)];
            makeStrutBetween(`cradle_prong_lower_${k + 1}`, pBase, pMid, [0.011 * S, 0.009 * S], matMetal, { embed: 0.010 * S, radialSeg: 6, parent: cradleGroup });
            makeStrutBetween(`cradle_prong_upper_${k + 1}`, pMid, pTip, [0.009 * S, 0.006 * S], matMetal, { embed: 0.006 * S, radialSeg: 6, parent: cradleGroup });
            const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
            const gemMesh = makeMesh(`cradle_prong_gem_${k + 1}`, gemGeo, matGem);
            gemMesh.position.set(pTip[0], pTip[1], pTip[2]);
            cradleGroup.add(gemMesh);
            gemGeo.dispose();
        }

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.044 * S, 0.016 * S, 0.004 * S, 2, 2.4), 0.12, 0.28);
        const plaqueMesh = markNamedPart(makeMesh('cradle_front_plaque', plaqueGeo, matMetal));
        plaqueMesh.position.set(0, L.cradleH * 0.50, L.rCradle * 0.94);
        cradleGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('cradle_plaque_decal', plaqueMesh, plaqueDecalMat, [0.102 * S, 0.034 * S], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0045 * S,
            parent: cradleGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.dieCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(corePivot, { name: 'col_die_body', type: 'sphere', parentNode: corePivot, layer: 'pickup' });
    if (cradleGroup) {
        addAutoCollider(cradleGroup, { name: 'col_die_cradle', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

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