// Asset: match_football | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted 32-panel truncated-icosahedron match football with optional trophy display stand & orbital showcase ring.

export const meta = {
    id: 'match_football',
    name: 'Pro Match Football',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'sports_equipment'],
    sceneTags: ['football', 'soccer', 'sports', 'ball', 'trophy', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_match', options: ['classic_match', 'champions_gold', 'neon_pitch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ballRadius: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.42, step: 0.02 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Match Hero', values: { colorway: 'classic_match', accentColor: '', ballRadius: 0.34, hasDisplayStand: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Standalone Pitch Ball', values: { colorway: 'classic_match', accentColor: '', ballRadius: 0.28, hasDisplayStand: false, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Champions Edition', values: { colorway: 'champions_gold', accentColor: '', ballRadius: 0.42, hasDisplayStand: true, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Stadium Night Edition', values: { colorway: 'neon_pitch', accentColor: '#00E5FF', ballRadius: 0.36, hasDisplayStand: true, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Trophy Stand', values: { colorway: 'champions_gold', accentColor: '#FF9E2C', ballRadius: 0.34, hasDisplayStand: true, hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['football_goal_net', 'championship_trophy_cup', 'stadium_corner_flag', 'football_cleat_boot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_match', 'champions_gold', 'neon_pitch'], 'classic_match');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ballRadius = clamp(options.ballRadius, 0.28, 0.42, 0.34);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ballRadius, hasDisplayStand, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        classic_match: { light: '#F4F6F8', dark: '#232830', seam: '#14181F', metal: '#B8C4D0', plinth: '#252A34', glow: '#2F6FD6' },
        champions_gold: { light: '#FAF4E8', dark: '#1E2D4C', seam: '#161B26', metal: '#D4A24C', plinth: '#2A231E', glow: '#FF9E2C' },
        neon_pitch: { light: '#DCE6F2', dark: '#1B2230', seam: '#10141C', metal: '#525E70', plinth: '#1E242E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_match;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rBall = ballRadius * S;
    const plinthH = 0.14 * S;
    const stemH = 0.20 * S;
    const ballCenterY = hasDisplayStand ? (plinthH + stemH + rBall * 0.86) : rBall;

    const L = strictLayout({
        S,
        rBall,
        rCore: rBall * 0.972,
        rPent: rBall * 0.324,
        rHex: rBall * 0.378,
        rOrbit: rBall * 1.36,
        rValve: rBall * 0.048,
        plinthW: Math.max(0.64 * S, rBall * 1.85),
        plinthH,
        plinthD: Math.max(0.56 * S, rBall * 1.65),
        stemH,
        ballCenterY
    });

    const matLight = makeMat('mat_ball_panel_light', 'primary_surface', {
        color: pal.light, roughness: 0.44, metalness: 0.04,
        microKind: 'leather', hdrClearcoat: 0.35
    });
    const matDark = makeMat('mat_ball_panel_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.56, metalness: 0.06,
        microKind: 'leather', hdrClearcoat: 0.25
    });
    const matSeam = makeMat('mat_ball_seam_core', 'cloth_accent', {
        color: pal.seam, roughness: 0.88, metalness: 0.02,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_ball_metal_trim', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_stand_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_ball_accent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_match;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ball_panel_light) matByName.mat_ball_panel_light.color.set(p.light);
        if (matByName.mat_ball_panel_dark) matByName.mat_ball_panel_dark.color.set(p.dark);
        if (matByName.mat_ball_seam_core) matByName.mat_ball_seam_core.color.set(p.seam);
        if (matByName.mat_ball_metal_trim) matByName.mat_ball_metal_trim.color.set(p.metal);
        if (matByName.mat_stand_plinth) matByName.mat_stand_plinth.color.set(p.plinth);
        if (matByName.mat_ball_accent_glow) {
            matByName.mat_ball_accent_glow.color.set(g);
            setDayEmissive(matByName.mat_ball_accent_glow, g, 0.28);
            setNightEmissive(matByName.mat_ball_accent_glow, g, 1.45);
        }
    });

    // ---- 1. Core Football Pivot & Truncated Icosahedron 32-Panel Assembly ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.ballCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const seamCoreGeo = new THREE.SphereGeometry(L.rCore, 24, 18);
    const seamCore = markNamedPart(makeMesh('football_seam_core', seamCoreGeo, matSeam));
    corePivot.add(seamCore);

    const phi = (1 + Math.sqrt(5)) * 0.5;
    const pitchTilt = Math.atan2(1, phi);
    const cosT = Math.cos(pitchTilt);
    const sinT = Math.sin(pitchTilt);

    const rawIco = [
        [0, 1, phi], [0, -1, phi], [0, 1, -phi], [0, -1, -phi],
        [1, phi, 0], [-1, phi, 0], [1, -phi, 0], [-1, -phi, 0],
        [phi, 0, 1], [-phi, 0, 1], [phi, 0, -1], [-phi, 0, -1]
    ];
    const icoVerts = rawIco.map(([x, y, z]) => {
        const v = new THREE.Vector3(x, y * cosT - z * sinT, y * sinT + z * cosT).normalize();
        return v;
    });

    const pentPts = [];
    for (let k = 0; k < 5; k++) {
        const a = (k * Math.PI * 2) / 5;
        pentPts.push([Math.cos(a) * L.rPent, Math.sin(a) * L.rPent]);
    }
    const hexPts = [];
    for (let k = 0; k < 6; k++) {
        const a = ((k + 0.5) * Math.PI * 2) / 6;
        hexPts.push([Math.cos(a) * L.rHex, Math.sin(a) * L.rHex]);
    }

    const pentGeo = makeBeveledExtrude(pentPts, L.rBall * 0.056, L.rBall * 0.022, {
        axis: 'z', cornerRadius: L.rPent * 0.14, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    });
    const hexGeo = makeBeveledExtrude(hexPts, L.rBall * 0.072, L.rBall * 0.025, {
        axis: 'z', cornerRadius: L.rHex * 0.12, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    });

    const basisMat = new THREE.Matrix4();
    const tmpT = new THREE.Vector3();
    const tmpU = new THREE.Vector3();

    for (let i = 0; i < icoVerts.length; i++) {
        const n = icoVerts[i];
        let nbr = null;
        for (let j = 0; j < icoVerts.length; j++) {
            if (i !== j && n.dot(icoVerts[j]) > 0.4) {
                nbr = icoVerts[j];
                break;
            }
        }
        tmpT.copy(nbr).addScaledVector(n, -nbr.dot(n)).normalize();
        tmpU.crossVectors(n, tmpT).normalize();
        basisMat.makeBasis(tmpT, tmpU, n);

        const pMesh = makeMesh(`football_pent_${i}`, pentGeo, matDark);
        pMesh.position.copy(n).multiplyScalar(L.rBall * 0.946);
        pMesh.quaternion.setFromRotationMatrix(basisMat);
        corePivot.add(pMesh);
    }

    let hexIdx = 0;
    let frontCrestHex = null;
    let bestFrontScore = -Infinity;
    let backValveData = null;
    let bestBackScore = -Infinity;

    for (let i = 0; i < icoVerts.length; i++) {
        for (let j = i + 1; j < icoVerts.length; j++) {
            if (icoVerts[i].dot(icoVerts[j]) <= 0.4) continue;
            for (let k = j + 1; k < icoVerts.length; k++) {
                if (icoVerts[i].dot(icoVerts[k]) <= 0.4 || icoVerts[j].dot(icoVerts[k]) <= 0.4) continue;
                const n = new THREE.Vector3().add(icoVerts[i]).add(icoVerts[j]).add(icoVerts[k]).normalize();
                const refA = icoVerts[i];
                tmpT.copy(refA).addScaledVector(n, -refA.dot(n)).normalize();
                tmpU.crossVectors(n, tmpT).normalize();
                basisMat.makeBasis(tmpT, tmpU, n);

                const hMesh = makeMesh(`football_hex_${hexIdx}`, hexGeo, matLight);
                hMesh.position.copy(n).multiplyScalar(L.rBall * 0.928);
                hMesh.quaternion.setFromRotationMatrix(basisMat);
                corePivot.add(hMesh);

                const frontScore = n.z + n.y * 0.42 - Math.abs(n.x) * 0.8;
                if (frontScore > bestFrontScore) {
                    bestFrontScore = frontScore;
                    frontCrestHex = hMesh;
                }
                const backScore = -n.z + n.y * 0.42 - Math.abs(n.x) * 0.8;
                if (backScore > bestBackScore) {
                    bestBackScore = backScore;
                    backValveData = { normal: n.clone(), quat: hMesh.quaternion.clone() };
                }
                hexIdx++;
            }
        }
    }
    pentGeo.dispose();
    hexGeo.dispose();

    // ---- 2. Front Hero Crest Decal & Back Inflation Valve Hardware ----
    if (frontCrestHex) {
        const matCrest = makeCanvasDecal('mat_football_crest_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#18202C';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 14;
            ctx2d.stroke();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PRO', w * 0.5, h * 0.42, w * 0.68);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('MATCH 05', w * 0.5, h * 0.64, w * 0.66);
        }, {
            size: 256, clipCircle: true, roughness: 0.32, metalness: 0.12,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('football_crest_decal', frontCrestHex, matCrest, [L.rHex * 1.15, L.rHex * 1.15], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: frontCrestHex
        });
    }

    if (backValveData) {
        const valveGroup = makeGroup('football_valve_group');
        valveGroup.position.copy(backValveData.normal).multiplyScalar(L.rBall * 0.985);
        valveGroup.quaternion.copy(backValveData.quat);
        corePivot.add(valveGroup);

        const grommetGeo = makeLatheProfile([
            [0, -0.014 * S], [L.rValve * 1.25, -0.014 * S], [L.rValve * 1.35, 0.002 * S],
            [L.rValve * 1.15, 0.010 * S], [L.rValve * 0.55, 0.010 * S], [0, 0.004 * S]
        ], 14);
        grommetGeo.rotateX(Math.PI * 0.5);
        const valveGrommet = markNamedPart(makeMesh('football_valve_grommet', grommetGeo, matMetal));
        const pinGeo = new THREE.CylinderGeometry(L.rValve * 0.36, L.rValve * 0.36, 0.016 * S, 8);
        pinGeo.rotateX(Math.PI * 0.5);
        const valvePin = makeMesh('football_valve_pin', pinGeo, matSeam);
        valvePin.position.set(0, 0, 0.004 * S);
        const valveGlowGeo = new THREE.TorusGeometry(L.rValve * 0.85, L.rValve * 0.16, 6, 14);
        const valveGlow = makeMesh('football_valve_ring', valveGlowGeo, matGlow, false);
        valveGlow.position.set(0, 0, 0.009 * S);
        valveGroup.add(valveGrommet, valvePin, valveGlow);
        grommetGeo.dispose();
        pinGeo.dispose();
        valveGlowGeo.dispose();
    }

    // ---- 3. Optional Sculpted 3-Prong Trophy Display Stand ----
    if (hasDisplayStand) {
        const standGroup = makeGroup('football_stand_group');
        animGroup.add(standGroup);

        const plinth = markNamedPart(makeMesh(
            'stand_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        standGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                standGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'stand_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.088 * S, 0.042 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], standGroup);

        const matPlaque = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PRO MATCH BALL', w * 0.5, h * 0.38, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText('OFFICIAL SIZE 5 · 32-PANEL', w * 0.5, h * 0.70, w - 56);
        }, {
            width: 512, height: 150, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('stand_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: standGroup
        });

        const stemGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.15 * S, 0.03 * S], [0.095 * S, 0.065 * S],
            [0.078 * S, L.stemH * 0.65], [0.115 * S, L.stemH], [0, L.stemH]
        ], 18);
        const stem = markNamedPart(makeMesh('stand_stem', stemGeo, matMetal));
        stem.position.set(0, L.plinthH - 0.010 * S, 0);
        standGroup.add(stem);
        stemGeo.dispose();

        const accentRingGeo = new THREE.TorusGeometry(0.118 * S, 0.012 * S, 8, 22);
        accentRingGeo.rotateX(Math.PI * 0.5);
        const accentRing = makeMesh('stand_collar_glow_ring', accentRingGeo, matGlow, false);
        accentRing.position.set(0, L.plinthH + L.stemH - 0.015 * S, 0);
        standGroup.add(accentRing);
        accentRingGeo.dispose();

        const hubY = L.plinthH + L.stemH - 0.015 * S;
        const padGeo = makeRoundedBox(0.068 * S, 0.028 * S, 0.068 * S, 0.010 * S, 2, 2.4);
        for (let p = 0; p < 3; p++) {
            const az = (p * Math.PI * 2) / 3 + Math.PI / 6;
            const cx = Math.cos(az);
            const sz = Math.sin(az);
            const rMid = L.rBall * 0.62;
            const rTip = L.rBall * 0.72;
            const yTip = L.ballCenterY - L.rBall * 0.66;

            const prongPts = [
                [cx * 0.08 * S, hubY - 0.01 * S, sz * 0.08 * S],
                [cx * rMid * 0.72, hubY + (yTip - hubY) * 0.42, sz * rMid * 0.72],
                [cx * rTip, yTip, sz * rTip]
            ];
            const prongGeo = makeTaperedTube(prongPts, [0.028 * S, 0.022 * S, 0.018 * S], 10, 8, { profile: 'strap', aspect: 1.5 });
            const prong = makeMesh(`stand_cradle_prong_${p}`, prongGeo, matMetal);
            standGroup.add(prong);
            prongGeo.dispose();

            const pad = makeMesh(`stand_cradle_pad_${p}`, padGeo, matPlinth);
            pad.position.set(cx * (rTip * 0.96), yTip + 0.014 * S, sz * (rTip * 0.96));
            pad.lookAt(0, L.ballCenterY, 0);
            standGroup.add(pad);
        }
        padGeo.dispose();

        addAutoCollider(standGroup, { name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    // ---- 4. Optional Orbital Showcase Ring ----
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ballCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringTiltGroup = makeGroup('orbit_ring_tilt');
        ringTiltGroup.rotation.set(0.42, 0, 0.24);
        ringPivot.add(ringTiltGroup);

        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.016 * S, 8, 32);
        const ringMesh = makeMesh('showcase_orbit_ring', ringGeo, matMetal);
        ringMesh.userData.allowFloat = true;
        ringTiltGroup.add(ringMesh);
        ringGeo.dispose();

        const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
        for (const sgn of [-1, 1]) {
            const star = makeMesh(`showcase_orbit_star_${sgn > 0 ? 'l' : 'r'}`, starGeo, matGlow, false);
            star.position.set(sgn * L.rOrbit, 0, 0);
            star.userData.allowFloat = true;
            ringTiltGroup.add(star);
        }
        starGeo.dispose();
    }

    // ---- 5. Standard Sockets & Physics Colliders ----
    addSocket('label_anchor', animGroup, [0, L.ballCenterY + L.rBall + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pickup_center', corePivot, [0, 0, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(corePivot, { name: 'col_football_sphere', type: 'sphere', parentNode: corePivot, layer: 'prop' });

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