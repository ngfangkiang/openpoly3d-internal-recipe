// Asset: twelve_sided_die | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Regular dodecahedron RPG d12 with opposite-face sum-13 numbering, chamfered face plates, optional metallic inlay cage, and tabletop velvet display plinth.

export const meta = {
    id: 'twelve_sided_die',
    name: 'Twelve-Sided Die',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_die'],
    sceneTags: ['die', 'dice', 'd12', 'dodecahedron', 'boardgame', 'tabletop', 'rpg', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_cobalt', options: ['royal_cobalt', 'crimson_ruby', 'emerald_jade', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bevelChamfer: { type: 'number', group: 'proportion', default: 0.10, min: 0.04, max: 0.18, step: 0.02 },
        hasInlayTrim: { type: 'boolean', group: 'structure', default: true },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Cobalt D12',
            values: { colorway: 'royal_cobalt', accentColor: '', bevelChamfer: 0.10, hasInlayTrim: true, hasDisplayStand: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Bare D12',
            values: { colorway: 'crimson_ruby', accentColor: '', bevelChamfer: 0.06, hasInlayTrim: false, hasDisplayStand: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Collector D12',
            values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', bevelChamfer: 0.14, hasInlayTrim: true, hasDisplayStand: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Runic D12',
            values: { colorway: 'emerald_jade', accentColor: '#00E5FF', bevelChamfer: 0.12, hasInlayTrim: true, hasDisplayStand: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crimson Pedestal D12',
            values: { colorway: 'crimson_ruby', accentColor: '#FFD166', bevelChamfer: 0.16, hasInlayTrim: false, hasDisplayStand: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['twenty_sided_die', 'six_sided_die', 'velvet_dice_tray', 'arcane_dice_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh, makeCanvasDecal,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, applyTexelUV,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_cobalt', 'crimson_ruby', 'emerald_jade', 'obsidian_gold'], 'royal_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bevelChamfer = clamp(options.bevelChamfer, 0.04, 0.18, 0.10);
    const hasInlayTrim = options.hasInlayTrim !== undefined ? Boolean(options.hasInlayTrim) : true;
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bevelChamfer, hasInlayTrim, hasDisplayStand, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        royal_cobalt: { core: '#1B3873', face: '#2F6FD6', trim: '#D4A24C', ink: '#FFF3C4', velvet: '#6B1F36', wood: '#6E4726' },
        crimson_ruby: { core: '#5E1826', face: '#C93B4B', trim: '#E0B45A', ink: '#FFF6E5', velvet: '#23314A', wood: '#5A3A22' },
        emerald_jade: { core: '#164832', face: '#2E8B57', trim: '#C8D2DC', ink: '#E6FFF2', velvet: '#4A2545', wood: '#6E4726' },
        obsidian_gold: { core: '#20242B', face: '#323844', trim: '#E6B84C', ink: '#FFD166', velvet: '#7A1F2B', wood: '#4E311B' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_cobalt;
    const inkHex = resolveHex(accentColor, pal.ink);

    const SQRT5 = Math.sqrt(5);
    const rDie = 0.185 * S;
    const rIn = rDie * Math.sqrt((5 + 2 * SQRT5) / 15);
    const rFace = rDie * Math.sqrt((10 - 2 * SQRT5) / 15);
    const rMid = rIn - rFace;
    const rOuter = Math.sqrt(Math.max(1e-6, rDie * rDie - rMid * rMid));
    const standH = hasDisplayStand ? 0.058 * S : 0;
    const cushionTopY = hasDisplayStand ? standH + 0.010 * S : 0;
    const plateDepth = 0.022 * S;
    const plateProtrude = 0.011 * S;
    const dieCenterY = hasDisplayStand ? (cushionTopY + rIn + plateProtrude - 0.005 * S) : (rIn + plateProtrude);

    const L = strictLayout({
        S,
        rDie,
        rIn,
        rFace,
        rMid,
        rOuter,
        bevelChamfer,
        plateDepth,
        plateProtrude,
        plateBevel: 0.0055 * S,
        trimDepth: 0.009 * S,
        rStud: (0.011 + bevelChamfer * 0.025) * S,
        rDecal: rFace * 0.56,
        standH,
        cushionTopY,
        rStand: rFace * 1.44,
        rCushion: rFace * 1.12,
        dieCenterY,
        hasInlayTrim,
        hasDisplayStand
    });

    const matCore = makeMat('mat_die_core', 'primary_surface', {
        color: pal.core, roughness: 0.52, metalness: 0.06, aoMode: 'cool'
    });
    const matFace = makeMat('mat_die_face', 'primary_surface', {
        color: pal.face, roughness: 0.20, metalness: 0.08,
        clearcoat: 0.65, clearcoatRoughness: 0.12, aoMode: 'warm'
    });
    const matTrim = makeMat('mat_die_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });

    const numeralMats = [];
    for (let num = 1; num <= 12; num++) {
        const label = String(num);
        const m = makeCanvasDecal(`mat_d12_num_${num}`, (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            const cx = w * 0.5;
            const cy = h * 0.5;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
            ctx.lineWidth = w * 0.024;
            ctx.beginPath();
            for (let k = 0; k < 5; k++) {
                const a = -Math.PI * 0.5 + (k * Math.PI * 2) / 5;
                const px = cx + Math.cos(a) * w * 0.41;
                const py = cy + Math.sin(a) * h * 0.41;
                if (k === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();

            ctx.fillStyle = '#FFFFFF';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const fontSize = num >= 10 ? Math.round(w * 0.40) : Math.round(w * 0.46);
            ctx.font = `700 ${fontSize}px Georgia, serif`;
            ctx.fillText(label, cx, cy + h * 0.02, w * 0.64);

            if (num === 6 || num === 9) {
                ctx.fillRect(cx - w * 0.13, cy + h * 0.24, w * 0.26, h * 0.036);
            }
            if (num === 12) {
                ctx.beginPath();
                ctx.arc(cx, cy - h * 0.27, w * 0.032, 0, Math.PI * 2);
                ctx.fill();
            }
        }, {
            size: 256,
            tint: inkHex,
            roughness: 0.14,
            metalness: 0.42,
            transparent: true,
            clipCircle: true,
            polygonOffset: true,
            dayEmissive: inkHex,
            dayEmissiveIntensity: 0.18,
            nightEmissive: inkHex,
            nightEmissiveIntensity: 1.35,
            nightUseAccent: true
        });
        numeralMats.push(m);
    }

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_cobalt;
        const g = rHex(applied.accentColor, p.ink);
        if (matByName.mat_die_core) matByName.mat_die_core.color.set(p.core);
        if (matByName.mat_die_face) matByName.mat_die_face.color.set(p.face);
        if (matByName.mat_die_trim) matByName.mat_die_trim.color.set(p.trim);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
        for (let num = 1; num <= 12; num++) {
            const nm = matByName[`mat_d12_num_${num}`];
            if (nm) {
                nm.color.set(g);
                setDayEmissive(nm, g, 0.18);
                setNightEmissive(nm, g, 1.35);
            }
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.dieCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    const stepAng = (Math.PI * 2) / 5;
    const verts = [];
    for (let k = 0; k < 5; k++) {
        const a = (k + 0.5) * stepAng;
        verts.push(new THREE.Vector3(L.rFace * Math.sin(a), L.rIn, L.rFace * Math.cos(a)));
    }
    for (let k = 0; k < 5; k++) {
        const a = (k + 0.5) * stepAng;
        verts.push(new THREE.Vector3(L.rOuter * Math.sin(a), L.rMid, L.rOuter * Math.cos(a)));
    }
    for (let k = 0; k < 5; k++) {
        const a = k * stepAng;
        verts.push(new THREE.Vector3(L.rOuter * Math.sin(a), -L.rMid, L.rOuter * Math.cos(a)));
    }
    for (let k = 0; k < 5; k++) {
        const a = k * stepAng;
        verts.push(new THREE.Vector3(L.rFace * Math.sin(a), -L.rIn, L.rFace * Math.cos(a)));
    }

    const faceDefs = [
        { num: 12, idx: [0, 1, 2, 3, 4] },
        { num: 1, idx: [19, 18, 17, 16, 15] }
    ];
    const upperNums = [10, 8, 6, 4, 2];
    const lowerNums = [9, 11, 3, 5, 7];
    for (let k = 0; k < 5; k++) {
        const kp = (k + 4) % 5;
        faceDefs.push({ num: upperNums[k], idx: [k, kp, 5 + kp, 10 + k, 5 + k] });
    }
    for (let j = 0; j < 5; j++) {
        const jn = (j + 1) % 5;
        faceDefs.push({ num: lowerNums[j], idx: [15 + j, 15 + jn, 10 + jn, 5 + j, 10 + j] });
    }

    const corePositions = [];
    const faceData = [];
    const worldUp = new THREE.Vector3(0, 1, 0);

    for (const fd of faceDefs) {
        const pts = fd.idx.map((vi) => verts[vi].clone());
        const center = new THREE.Vector3();
        for (const p of pts) center.add(p);
        center.multiplyScalar(1 / 5);
        const normal = center.clone().normalize();

        const e1 = pts[1].clone().sub(pts[0]);
        const e2 = pts[2].clone().sub(pts[0]);
        if (e1.clone().cross(e2).dot(normal) < 0) pts.reverse();

        for (let t = 1; t <= 3; t++) {
            const p0 = pts[0], p1 = pts[t], p2 = pts[t + 1];
            corePositions.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
        }

        let rightVec, upVec;
        if (normal.y > 0.95) {
            rightVec = new THREE.Vector3(1, 0, 0);
            upVec = new THREE.Vector3(0, 0, -1);
        } else if (normal.y < -0.95) {
            rightVec = new THREE.Vector3(1, 0, 0);
            upVec = new THREE.Vector3(0, 0, 1);
        } else {
            rightVec = new THREE.Vector3().crossVectors(worldUp, normal).normalize();
            upVec = new THREE.Vector3().crossVectors(normal, rightVec).normalize();
        }
        const basisMat = new THREE.Matrix4().makeBasis(rightVec, upVec, normal);
        const quat = new THREE.Quaternion().setFromRotationMatrix(basisMat);

        const localPent = pts.map((p) => {
            const d = p.clone().sub(center);
            return [d.dot(rightVec), d.dot(upVec)];
        });
        faceData.push({ num: fd.num, center, normal, quat, localPent });
    }

    const rawCoreGeo = new THREE.BufferGeometry();
    rawCoreGeo.setAttribute('position', new THREE.Float32BufferAttribute(corePositions, 3));
    const coreGeo = applyTexelUV(bakeConvexEdgeHighlight(makeFaceted(rawCoreGeo), 0.16), 256, 0);
    corePivot.add(markNamedPart(makeMesh('d12_core_body', coreGeo, matCore)));
    coreGeo.dispose();

    const plateScale = 1.0 - L.bevelChamfer;
    const decalGeo = new THREE.CircleGeometry(L.rDecal, 18);

    for (const f of faceData) {
        const platePts = f.localPent.map(([px, py]) => [px * plateScale, py * plateScale]);
        const plateGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(platePts, L.plateDepth, L.plateBevel, {
                axis: 'z',
                cornerRadius: 0.008 * S,
                cornerSegments: 2,
                bevelSegments: 2,
                smoothBevel: true
            }),
            0.14
        );
        const plateMesh = makeMesh(`d12_face_plate_${f.num}`, plateGeo, matFace);
        const plateCenterPos = f.center.clone().addScaledVector(f.normal, L.plateProtrude - L.plateDepth * 0.5);
        plateMesh.position.copy(plateCenterPos);
        plateMesh.quaternion.copy(f.quat);
        corePivot.add(f.num === 12 ? markNamedPart(plateMesh) : plateMesh);
        plateGeo.dispose();

        const decalMesh = makeMesh(`d12_numeral_${f.num}`, decalGeo, numeralMats[f.num - 1], false);
        const decalPos = f.center.clone().addScaledVector(f.normal, L.plateProtrude + L.plateBevel + 0.0045 * S);
        decalMesh.position.copy(decalPos);
        decalMesh.quaternion.copy(f.quat);
        corePivot.add(decalMesh);

        if (L.hasInlayTrim) {
            const outerTrimScale = Math.min(0.95, plateScale + 0.012);
            const innerTrimScale = outerTrimScale * 0.80;
            const outerPts = f.localPent.map(([px, py]) => [px * outerTrimScale, py * outerTrimScale]);
            const innerPts = f.localPent.map(([px, py]) => [px * innerTrimScale, py * innerTrimScale]).reverse();
            const trimGeo = bakeConvexEdgeHighlight(
                makeBeveledExtrude(outerPts, L.trimDepth, 0.0025 * S, {
                    axis: 'z',
                    cornerRadius: 0.005 * S,
                    cornerSegments: 1,
                    bevelSegments: 1,
                    holes: [innerPts]
                }),
                0.18
            );
            const trimMesh = makeMesh(`d12_trim_frame_${f.num}`, trimGeo, matTrim);
            const trimPos = f.center.clone().addScaledVector(f.normal, L.plateProtrude + L.plateBevel * 0.45);
            trimMesh.position.copy(trimPos);
            trimMesh.quaternion.copy(f.quat);
            corePivot.add(trimMesh);
            trimGeo.dispose();
        }
    }
    decalGeo.dispose();

    if (L.hasInlayTrim) {
        const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rStud, 0)), 0.20);
        for (let i = 0; i < verts.length; i++) {
            const v = verts[i];
            const n = v.clone().normalize();
            const stud = makeMesh(`d12_vertex_stud_${i + 1}`, studGeo, matTrim);
            stud.position.copy(v).addScaledVector(n, -0.003 * S);
            stud.quaternion.setFromUnitVectors(worldUp, n);
            corePivot.add(stud);
        }
        studGeo.dispose();
    }

    let standGroup = null;
    if (L.hasDisplayStand) {
        standGroup = makeGroup('d12_display_stand');
        animGroup.add(standGroup);

        const standBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rStand, 0],
            [L.rStand * 0.96, L.standH * 0.35],
            [L.rStand * 0.84, L.standH * 0.72],
            [L.rStand * 0.88, L.standH],
            [L.rCushion * 0.96, L.standH],
            [L.rCushion * 0.92, L.standH * 0.78],
            [0, L.standH * 0.78]
        ], 10), 0.14);
        standGroup.add(markNamedPart(makeMesh('d12_stand_plinth', standBaseGeo, matWood)));
        standBaseGeo.dispose();

        const brassRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rStand * 0.88, L.standH * 0.18],
            [L.rStand * 1.01, L.standH * 0.22],
            [L.rStand * 1.00, L.standH * 0.40],
            [L.rStand * 0.87, L.standH * 0.42]
        ], 10), 0.18);
        standGroup.add(makeMesh('d12_stand_brass_band', brassRingGeo, matTrim));
        brassRingGeo.dispose();

        const cushionGeo = makeLatheProfile([
            [0, L.standH * 0.74],
            [L.rCushion * 0.96, L.standH * 0.74],
            [L.rCushion * 0.94, L.cushionTopY - 0.004 * S],
            [L.rCushion * 0.74, L.cushionTopY],
            [0, L.cushionTopY]
        ], 16);
        standGroup.add(markNamedPart(makeMesh('d12_stand_velvet_pad', cushionGeo, matVelvet)));
        cushionGeo.dispose();

        for (let k = 0; k < 5; k++) {
            const a = (k + 0.5) * stepAng;
            const sx = Math.sin(a);
            const cz = Math.cos(a);
            const rClawBase = L.rStand * 0.84;
            const rClawTip = L.rFace + 0.016 * S;
            const clawPts = [
                [sx * rClawBase, L.standH * 0.72, cz * rClawBase],
                [sx * (rClawBase * 0.96), L.standH + 0.028 * S, cz * (rClawBase * 0.96)],
                [sx * rClawTip, L.standH + 0.046 * S, cz * rClawTip]
            ];
            const clawGeo = makeTaperedTube(clawPts, [0.010 * S, 0.0085 * S, 0.006 * S], 8, 6, { profile: 'strap' });
            standGroup.add(makeMesh(`d12_stand_claw_${k + 1}`, clawGeo, matTrim));
            clawGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.dieCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(corePivot, { name: 'col_d12_body', type: 'sphere', parentNode: corePivot, layer: 'pickup' });
    if (standGroup) {
        addAutoCollider(standGroup, { name: 'col_d12_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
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