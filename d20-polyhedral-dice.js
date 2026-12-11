// Asset: d20_polyhedral_dice | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'd20_polyhedral_dice',
    name: 'Polyhedral D20 Dice',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_dice'],
    sceneTags: ['d20', 'dice', 'polyhedral', 'tabletop', 'rpg', 'boardgame', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dieRadius: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.20, step: 0.01 },
        hasDisplayCradle: { type: 'boolean', group: 'structure', default: true },
        hasRunicTrim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Collector D20',
            values: { rarity: 'epic', accentColor: '', dieRadius: 0.16, hasDisplayCradle: true, hasRunicTrim: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Tabletop Die',
            values: { rarity: 'rare', accentColor: '', dieRadius: 0.12, hasDisplayCradle: false, hasRunicTrim: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sovereign D20',
            values: { rarity: 'legendary', accentColor: '', dieRadius: 0.20, hasDisplayCradle: true, hasRunicTrim: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Crit Night',
            values: { rarity: 'epic', accentColor: '#00E5FF', dieRadius: 0.17, hasDisplayCradle: true, hasRunicTrim: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Armored Relic D20',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', dieRadius: 0.18, hasDisplayCradle: false, hasRunicTrim: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['hex_velvet_dice_tray', 'wooden_dice_tower', 'brass_rpg_token_set', 'miniature_hero_pawn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dieRadius = clamp(options.dieRadius, 0.12, 0.20, 0.16);
    const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
    const hasRunicTrim = options.hasRunicTrim !== undefined ? Boolean(options.hasRunicTrim) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, dieRadius, hasDisplayCradle, hasRunicTrim, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { resin: '#2558B8', frame: '#8FA0B5', trim: '#D6E2F0', glow: '#00E5FF', velvet: '#1F3A5C', wood: '#7D5432' },
        epic: { resin: '#5D2FA8', frame: '#D4A24C', trim: '#F2D58B', glow: '#B36BFF', velvet: '#3A1D4D', wood: '#6E4726' },
        legendary: { resin: '#A81E38', frame: '#E0AE46', trim: '#FFF0C2', glow: '#FF9E2C', velvet: '#4A1926', wood: '#5A361E' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDie = dieRadius * S;
    const inRadius = rDie * 0.79465447;
    const inlayDepth = 0.015 * S;
    const inlayProtrude = 0.007 * S;
    const footH = 0.018 * S;
    const trayBaseH = 0.026 * S;
    const trayWallH = 0.042 * S;
    const velvetH = 0.012 * S;
    const trayCushionTopY = footH + trayBaseH + velvetH;
    const dieCenterY = hasDisplayCradle
        ? (trayCushionTopY + inRadius + inlayProtrude - 0.005 * S)
        : (inRadius + inlayProtrude);

    const L = strictLayout({
        S,
        rDie,
        inRadius,
        inlayDepth,
        inlayProtrude,
        inlayBevel: 0.0026 * S,
        rVertexCap: Math.max(0.016 * S, rDie * 0.14),
        rVertexGem: Math.max(0.008 * S, rDie * 0.062),
        footH,
        trayBaseH,
        trayWallH,
        velvetH,
        trayCushionTopY,
        rTrayOuter: rDie * 1.62,
        rTrayInner: rDie * 1.32,
        dieCenterY
    });

    const matResin = makeMat('mat_d20_resin', 'primary_surface', {
        color: pal.resin, roughness: 0.14, metalness: 0.06,
        clearcoat: 0.85, clearcoatRoughness: 0.10, aoMode: 'warm'
    });
    const matFrame = makeMat('mat_d20_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_d20_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.18, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_d20_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matWood = makeMat('mat_tray_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });

    const matDecalNat20 = makeCanvasDecal('mat_decal_nat20', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = '#FFE8A3';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 240, 194, 0.55)';
        ctx.lineWidth = w * 0.012;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFF3C4';
        ctx.font = `900 ${Math.round(w * 0.42)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('20', cx, cy + h * 0.03, w * 0.68);

        ctx.fillStyle = '#FFE082';
        ctx.beginPath();
        ctx.arc(cx, h * 0.19, w * 0.026, 0, Math.PI * 2);
        ctx.arc(cx, h * 0.81, w * 0.022, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 512, roughness: 0.24, metalness: 0.42, clipCircle: true,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matDecalPlaque = makeCanvasDecal('mat_decal_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2814';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = h * 0.10;
        ctx.strokeRect(h * 0.08, h * 0.08, w - h * 0.16, h - h * 0.16);
        ctx.fillStyle = '#FFF0C2';
        ctx.font = `900 ${Math.round(h * 0.54)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NAT 20', w * 0.5, h * 0.54, w * 0.78);
    }, {
        width: 256, height: 96, roughness: 0.30, metalness: 0.48, transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_d20_resin) matByName.mat_d20_resin.color.set(p.resin);
        if (matByName.mat_d20_frame) matByName.mat_d20_frame.color.set(p.frame);
        if (matByName.mat_d20_trim) matByName.mat_d20_trim.color.set(p.trim);
        if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
        if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
        if (matByName.mat_d20_glow) {
            matByName.mat_d20_glow.color.set(g);
            setDayEmissive(matByName.mat_d20_glow, g, 0.35);
            setNightEmissive(matByName.mat_d20_glow, g, 1.45);
        }
        if (matByName.mat_decal_nat20) {
            setDayEmissive(matByName.mat_decal_nat20, g, 0.22);
            setNightEmissive(matByName.mat_decal_nat20, g, 1.25);
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.dieCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-360, 360], y: [-360, 360], z: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });

    const rawIco = new THREE.IcosahedronGeometry(L.rDie, 0);
    const posAttr = rawIco.getAttribute('position');
    const readFaces = (attr) => {
        const out = [];
        for (let f = 0; f < attr.count; f += 3) {
            const v0 = new THREE.Vector3().fromBufferAttribute(attr, f);
            const v1 = new THREE.Vector3().fromBufferAttribute(attr, f + 1);
            const v2 = new THREE.Vector3().fromBufferAttribute(attr, f + 2);
            const center = new THREE.Vector3().add(v0).add(v1).add(v2).multiplyScalar(1 / 3);
            const normal = new THREE.Vector3().subVectors(v1, v0).cross(new THREE.Vector3().subVectors(v2, v0)).normalize();
            if (normal.dot(center) < 0) normal.negate();
            out.push({ v0, v1, v2, center, normal, edgeLen: v0.distanceTo(v1) });
        }
        return out;
    };

    const rawFaces = readFaces(posAttr);
    let topIdx = 0;
    for (let i = 1; i < rawFaces.length; i++) {
        if (rawFaces[i].normal.y > rawFaces[topIdx].normal.y) topIdx = i;
    }
    const qTilt = new THREE.Quaternion().setFromUnitVectors(rawFaces[topIdx].normal.clone(), new THREE.Vector3(0, 1, 0));
    const alignedV0 = rawFaces[topIdx].v0.clone().applyQuaternion(qTilt);
    const yawAng = Math.atan2(alignedV0.x, alignedV0.z);
    const qYaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -yawAng + Math.PI);
    rawIco.applyQuaternion(qYaw.multiply(qTilt));

    const icoGeo = bakeConvexEdgeHighlight(makeFaceted(rawIco, true), 0.14, 0.25);
    corePivot.add(markNamedPart(makeMesh('d20_body_chassis', icoGeo, matFrame)));

    const faces = readFaces(icoGeo.getAttribute('position'));
    icoGeo.dispose();

    const edgeLen = faces[0].edgeLen;
    const rFaceTri = (edgeLen / Math.sqrt(3)) * 0.77;
    const makeTri2D = (r) => [
        [0, r],
        [-r * Math.sin(Math.PI / 3), -r * 0.5],
        [r * Math.sin(Math.PI / 3), -r * 0.5]
    ];

    const inlaySideGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeTri2D(rFaceTri), L.inlayDepth, L.inlayBevel, {
            axis: 'z', cornerRadius: L.rDie * 0.042, bevelSegments: 2
        })
    );
    const inlayTopPts = [
        [0, -rFaceTri],
        [rFaceTri * Math.sin(Math.PI / 3), rFaceTri * 0.5],
        [-rFaceTri * Math.sin(Math.PI / 3), rFaceTri * 0.5]
    ];
    const inlayTopGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(inlayTopPts, L.inlayDepth, L.inlayBevel, {
            axis: 'y', cornerRadius: L.rDie * 0.042, bevelSegments: 2
        })
    );

    const pipPts = makeTri2D(rFaceTri * 0.30);
    const pipGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(pipPts, 0.010 * S, 0.0018 * S, {
            axis: 'z', cornerRadius: L.rDie * 0.018, bevelSegments: 1
        })
    );

    let topFaceIdx = 0;
    for (let i = 1; i < faces.length; i++) {
        if (faces[i].normal.y > faces[topFaceIdx].normal.y) topFaceIdx = i;
    }

    let topInlayMesh = null;
    for (let i = 0; i < faces.length; i++) {
        const f = faces[i];
        const isTop = i === topFaceIdx;
        if (isTop) {
            topInlayMesh = markNamedPart(makeMesh('d20_face_inlay_20', inlayTopGeo, matResin));
            topInlayMesh.position.set(f.center.x, f.center.y + L.inlayProtrude - L.inlayDepth * 0.5, f.center.z);
            corePivot.add(topInlayMesh);
        } else {
            const zAxis = f.normal.clone().normalize();
            const yAxis = f.v0.clone().sub(f.center).normalize();
            const xAxis = new THREE.Vector3().crossVectors(yAxis, zAxis).normalize();
            const orthY = new THREE.Vector3().crossVectors(zAxis, xAxis).normalize();
            const basis = new THREE.Matrix4().makeBasis(xAxis, orthY, zAxis);

            const inlay = makeMesh(`d20_face_inlay_${i + 1}`, inlaySideGeo, matResin);
            inlay.quaternion.setFromRotationMatrix(basis);
            inlay.position.copy(f.center).addScaledVector(zAxis, L.inlayProtrude - L.inlayDepth * 0.5);
            corePivot.add(inlay);

            const isUpperAccent = f.normal.y > 0.25 && f.normal.z > -0.25;
            const pipMat = isUpperAccent ? matGlow : matTrim;
            const pip = makeMesh(`d20_face_pip_${i + 1}`, pipGeo, pipMat);
            pip.quaternion.setFromRotationMatrix(basis);
            pip.position.copy(f.center).addScaledVector(zAxis, L.inlayProtrude + 0.0015 * S);
            corePivot.add(pip);
        }
    }
    inlaySideGeo.dispose();
    inlayTopGeo.dispose();
    pipGeo.dispose();

    if (topInlayMesh) {
        const decalDiameter = rFaceTri * 0.86;
        mountSurfaceDecal('d20_decal_nat20', topInlayMesh, matDecalNat20, [decalDiameter, decalDiameter], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, clampToHost: true, parent: corePivot
        });
    }

    if (hasRunicTrim) {
        const uniqueVerts = [];
        for (const f of faces) {
            for (const v of [f.v0, f.v1, f.v2]) {
                let exists = false;
                for (const u of uniqueVerts) {
                    if (u.distanceTo(v) < 0.002 * S) { exists = true; break; }
                }
                if (!exists) uniqueVerts.push(v.clone());
            }
        }

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.012 * S],
            [L.rVertexCap, -0.004 * S],
            [L.rVertexCap * 0.84, 0.006 * S],
            [L.rVertexCap * 0.34, 0.013 * S],
            [0, 0.015 * S]
        ], 5));
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rVertexGem, 0), true);
        const upVec = new THREE.Vector3(0, 1, 0);

        let gemIdx = 0;
        for (let vi = 0; vi < uniqueVerts.length; vi++) {
            const v = uniqueVerts[vi];
            const dir = v.clone().normalize();
            const qCap = new THREE.Quaternion().setFromUnitVectors(upVec, dir);
            const cap = makeMesh(`d20_vertex_cap_${vi + 1}`, capGeo, matFrame);
            cap.quaternion.copy(qCap);
            cap.position.copy(v);
            corePivot.add(cap);

            if (v.y > 0.01 * S) {
                gemIdx += 1;
                const gem = makeMesh(`d20_vertex_gem_${gemIdx}`, gemGeo, matGlow);
                gem.quaternion.copy(qCap);
                gem.position.copy(v).addScaledVector(dir, 0.013 * S);
                corePivot.add(gem);
            }
        }
        capGeo.dispose();
        gemGeo.dispose();
    }

    if (hasDisplayCradle) {
        const trayGroup = makeGroup('d20_display_cradle');
        animGroup.add(trayGroup);

        const makeHex2D = (r) => {
            const pts = [];
            for (let i = 0; i < 6; i++) {
                const a = (i * Math.PI) / 3 + Math.PI / 6;
                pts.push([Math.cos(a) * r, Math.sin(a) * r]);
            }
            return pts;
        };

        const hexOuterPts = makeHex2D(L.rTrayOuter);
        const hexInnerPts = makeHex2D(L.rTrayInner);
        const hexVelvetPts = makeHex2D(L.rTrayInner - 0.004 * S);

        const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexOuterPts, L.trayBaseH, 0.004 * S, {
            axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
        }));
        const baseMesh = markNamedPart(makeMesh('d20_tray_base', baseGeo, matWood));
        baseMesh.position.set(0, L.footH + L.trayBaseH * 0.5, 0);
        trayGroup.add(baseMesh);
        baseGeo.dispose();

        const wallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexOuterPts, L.trayWallH, 0.004 * S, {
            axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2, holes: [hexInnerPts]
        }));
        const wallMesh = markNamedPart(makeMesh('d20_tray_wall', wallGeo, matWood));
        wallMesh.position.set(0, L.footH + L.trayBaseH + L.trayWallH * 0.5 - 0.004 * S, 0);
        trayGroup.add(wallMesh);
        wallGeo.dispose();

        const velvetGeo = makeBeveledExtrude(hexVelvetPts, L.velvetH, 0.002 * S, {
            axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1
        });
        const velvetMesh = markNamedPart(makeMesh('d20_tray_velvet', velvetGeo, matVelvet));
        velvetMesh.position.set(0, L.footH + L.trayBaseH + L.velvetH * 0.5, 0);
        trayGroup.add(velvetMesh);
        velvetGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.018 * S, 0],
            [0.022 * S, L.footH * 0.45],
            [0.016 * S, L.footH + 0.006 * S],
            [0, L.footH + 0.006 * S]
        ], 10));
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.trayWallH + 0.012 * S, 0.030 * S, 0.005 * S, 1, 2.4));

        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 + Math.PI / 6;
            const c = Math.cos(a);
            const s = Math.sin(a);

            const foot = makeMesh(`d20_tray_foot_${i + 1}`, footGeo, matFrame);
            foot.position.set(c * L.rTrayOuter * 0.84, 0, s * L.rTrayOuter * 0.84);
            trayGroup.add(foot);

            const clasp = makeMesh(`d20_tray_clasp_${i + 1}`, claspGeo, matFrame);
            clasp.position.set(c * (L.rTrayOuter - 0.006 * S), L.footH + L.trayBaseH + L.trayWallH * 0.5, s * (L.rTrayOuter - 0.006 * S));
            clasp.rotation.y = -a;
            trayGroup.add(clasp);
        }
        footGeo.dispose();
        claspGeo.dispose();

        const frontApothem = L.rTrayOuter * Math.cos(Math.PI / 6);
        const plaqueW = L.rTrayOuter * 0.54;
        const plaqueH = L.trayWallH * 0.68;
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.003 * S, 1, 2.4));
        const plaqueMesh = markNamedPart(makeMesh('d20_tray_plaque', plaqueGeo, matFrame));
        plaqueMesh.position.set(0, L.footH + L.trayBaseH + L.trayWallH * 0.46, frontApothem + 0.003 * S);
        trayGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('d20_tray_plaque_decal', plaqueMesh, matDecalPlaque, [plaqueW * 0.84, plaqueH * 0.78], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, clampToHost: true, parent: trayGroup
        });

        addAutoCollider(trayGroup, { name: 'col_d20_tray', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

    addSocket('pickup_center', animGroup, [0, L.dieCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(corePivot, { name: 'col_d20_body', type: 'sphere', parentNode: corePivot, layer: 'pickup' });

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