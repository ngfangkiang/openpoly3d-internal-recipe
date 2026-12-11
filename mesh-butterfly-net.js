// Asset: mesh_butterfly_net | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center
// Primary: sculpted grip + tapered pole + Y-yoke + chunky oval hoop + lofted woven mesh bag

export const meta = {
    id: 'mesh_butterfly_net',
    name: 'Mesh Butterfly Net',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'bug_catching_tool', 'energy_core'],
    sceneTags: ['tool', 'butterfly_net', 'bug_net', 'outdoor', 'cozy', 'camping', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        styleVariant: { type: 'select', group: 'style', default: 'meadow_bamboo', options: ['meadow_bamboo', 'ranger_ash', 'royal_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        poleLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.58, max: 1.02, step: 0.06 },
        hoopRadius: { type: 'number', group: 'proportion', default: 0.22, min: 0.17, max: 0.28, step: 0.02 },
        hasFieldKit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Collector Net', values: { styleVariant: 'meadow_bamboo', accentColor: '', poleLength: 0.78, hoopRadius: 0.22, hasFieldKit: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Bug Net', values: { styleVariant: 'ranger_ash', accentColor: '', poleLength: 0.58, hoopRadius: 0.17, hasFieldKit: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Canopy Net', values: { styleVariant: 'royal_brass', accentColor: '', poleLength: 1.02, hoopRadius: 0.28, hasFieldKit: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Firefly Lantern Net', values: { styleVariant: 'ranger_ash', accentColor: '#FF9E2C', poleLength: 0.84, hoopRadius: 0.24, hasFieldKit: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Orchard Sweeper', values: { styleVariant: 'royal_brass', accentColor: '#3B8C5A', poleLength: 0.66, hoopRadius: 0.27, hasFieldKit: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['glass_specimen_jar', 'monarch_butterfly_companion', 'field_naturalist_satchel', 'wooden_insect_display_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeLoftSurface, makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const styleVariant = pick(options.styleVariant, ['meadow_bamboo', 'ranger_ash', 'royal_brass'], 'meadow_bamboo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const poleLength = clamp(options.poleLength, 0.58, 1.02, 0.78);
    const hoopRadius = clamp(options.hoopRadius, 0.17, 0.28, 0.22);
    const hasFieldKit = options.hasFieldKit !== undefined ? Boolean(options.hasFieldKit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ styleVariant, accentColor, poleLength, hoopRadius, hasFieldKit, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: styleVariant === 'royal_brass' ? 'legendary' : 'rare'
    });

    const PALETTES = {
        meadow_bamboo: {
            pole: '#B8894A', grip: '#6E4726', metal: '#D4A24C', darkMetal: '#3A414A',
            wrap: '#3B8C5A', netThread: '#F7F3E3', glow: '#FF9E2C'
        },
        ranger_ash: {
            pole: '#8D6744', grip: '#4D3220', metal: '#A8B5C2', darkMetal: '#343A42',
            wrap: '#2F6FD6', netThread: '#EEF5FB', glow: '#00E5FF'
        },
        royal_brass: {
            pole: '#6E4726', grip: '#5A3A22', metal: '#DFB054', darkMetal: '#2E333B',
            wrap: '#C93B4B', netThread: '#FFF6E5', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[styleVariant] || PALETTES.meadow_bamboo;
    const accentHex = resolveHex(accentColor, pal.wrap);
    const glowHex = resolveHex(accentColor, pal.glow);

    const gripLen = 0.26 * S;
    const rGrip = 0.023 * S;
    const poleLen = poleLength * S;
    const rHoop = hoopRadius * S;
    const rHoopY = rHoop * 1.12;
    const rHoopTube = 0.0135 * S;
    const netDepth = clamp(hoopRadius * 1.92, 0.32, 0.56, 0.42) * S;
    const yokeH = 0.105 * S;

    const L = strictLayout({
        S, gripLen, rGrip, poleLen, rHoop, rHoopY, rHoopTube, netDepth, yokeH,
        rPoleBase: 0.021 * S, rPoleTop: 0.0165 * S,
        yokeThickZ: 0.036 * S, hasFieldKit
    });

    const matPole = makeMat('mat_net_pole', 'wood_natural', {
        color: pal.pole, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_net_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_net_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_net_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matWrap = makeMat('mat_net_wrap', 'cloth_accent', {
        color: accentHex, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLure = makeMat('mat_net_lure', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matGlass = makeMat('mat_net_glass', 'glass_clear', {
        color: '#DDF4FF', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });

    const matNetMesh = makeCanvasDecal('mat_net_mesh', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cells = 12;
        const step = w / cells;
        ctx2d.strokeStyle = pal.netThread;
        ctx2d.lineWidth = Math.max(4, step * 0.18);
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        for (let i = -cells; i <= cells * 2; i++) {
            ctx2d.moveTo(i * step, 0);
            ctx2d.lineTo(i * step + h, h);
            ctx2d.moveTo(i * step, 0);
            ctx2d.lineTo(i * step - h, h);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        for (let ix = 0; ix <= cells; ix++) {
            for (let iy = 0; iy <= cells; iy++) {
                ctx2d.beginPath();
                ctx2d.arc(ix * step, iy * step, step * 0.11, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }
    }, {
        width: 512, height: 512, roughness: 0.86, metalness: 0.02,
        alphaTest: 0.35, transparent: false, doubleSide: true
    });
    if (matNetMesh.map) {
        matNetMesh.map.wrapS = THREE.RepeatWrapping;
        matNetMesh.map.wrapT = THREE.RepeatWrapping;
        matNetMesh.map.repeat.set(5, 3);
        matNetMesh.map.needsUpdate = true;
    }

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.styleVariant] || PALETTES.meadow_bamboo;
        const wHex = rHex(applied.accentColor, p.wrap);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_net_pole) matByName.mat_net_pole.color.set(p.pole);
        if (matByName.mat_net_grip) matByName.mat_net_grip.color.set(p.grip);
        if (matByName.mat_net_metal) matByName.mat_net_metal.color.set(p.metal);
        if (matByName.mat_net_wrap) matByName.mat_net_wrap.color.set(wHex);
        if (matByName.mat_net_lure) {
            matByName.mat_net_lure.color.set(gHex);
            setDayEmissive(matByName.mat_net_lure, gHex, 0.28);
            setNightEmissive(matByName.mat_net_lure, gHex, 1.50);
        }
    });

    // 1. Ergonomic Grip & Pommel centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matMetal, gem: matLure }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // 2. Tapered Bamboo / Hardwood Pole with Sculpted Nodes & Brass Ferrules
    const poleStartY = gripRes.topY - 0.015 * S;
    const poleEndY = gripRes.topY + L.poleLen;
    const polePairs = [[0, poleStartY]];
    const poleSteps = 12;
    for (let i = 0; i <= poleSteps; i++) {
        const t = i / poleSteps;
        const y = poleStartY + (poleEndY - poleStartY) * t;
        const baseR = L.rPoleBase + (L.rPoleTop - L.rPoleBase) * t;
        const nodeBump = (i === 4 || i === 8) ? 0.0028 * S : 0;
        polePairs.push([baseR + nodeBump, y]);
    }
    polePairs.push([0, poleEndY]);
    const poleGeo = makeLatheProfile(polePairs, lodSeg(14, 10));
    const poleMesh = markNamedPart(makeMesh('net_pole_shaft', poleGeo, matPole));
    animGroup.add(poleMesh);
    poleGeo.dispose();

    const ferruleFracs = [0.04, 0.48, 0.94];
    for (const [idx, frac] of ferruleFracs.entries()) {
        const fy = gripRes.topY + L.poleLen * frac;
        const fr = (L.rPoleBase + (L.rPoleTop - L.rPoleBase) * frac) + 0.0038 * S;
        const fh = (idx === 2 ? 0.046 : 0.030) * S;
        const fGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -fh * 0.5], [fr * 0.94, -fh * 0.5], [fr * 1.06, -fh * 0.25],
            [fr * 1.06, fh * 0.25], [fr * 0.94, fh * 0.5], [0, fh * 0.5]
        ], lodSeg(14, 10)), 0.12);
        const fMesh = makeMesh(`pole_ferrule_${idx}`, fGeo, matMetal);
        fMesh.position.set(0, fy, 0);
        animGroup.add(fMesh);
        fGeo.dispose();
    }

    // 3. Sculpted Brass Y-Yoke & Hoop Mount Collar
    const yokeBaseY = poleEndY - 0.012 * S;
    const hoopBotY = yokeBaseY + L.yokeH * 0.72;
    const hoopCenterY = hoopBotY + L.rHoopY;
    const hoopTopY = hoopCenterY + L.rHoopY;

    const yokeCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPoleTop * 1.32, 0], [L.rPoleTop * 1.48, 0.022 * S],
        [L.rPoleTop * 1.44, 0.056 * S], [L.rPoleTop * 1.24, 0.068 * S], [0, 0.068 * S]
    ], lodSeg(14, 10)), 0.12);
    const yokeCollar = markNamedPart(makeMesh('net_yoke_collar', yokeCollarGeo, matMetal));
    yokeCollar.position.set(0, yokeBaseY - 0.008 * S, 0);
    animGroup.add(yokeCollar);
    yokeCollarGeo.dispose();

    const spreadX = Math.min(L.rHoop * 0.44, 0.105 * S);
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, 0], [0.024 * S, 0],
        [spreadX + 0.018 * S, L.yokeH * 0.88], [spreadX - 0.014 * S, L.yokeH * 1.04],
        [0.016 * S, L.yokeH * 0.56], [-0.016 * S, L.yokeH * 0.56],
        [-spreadX + 0.014 * S, L.yokeH * 1.04], [-spreadX - 0.018 * S, L.yokeH * 0.88]
    ], L.yokeThickZ, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const yokeMesh = markNamedPart(makeMesh('net_yoke_fork', yokeGeo, matMetal));
    yokeMesh.position.set(0, yokeBaseY + 0.018 * S, 0);
    animGroup.add(yokeMesh);
    yokeGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
    for (const sx of [-1, 1]) {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.034 * S, L.yokeThickZ * 1.18, 0.008 * S, 2, 2.5), 0.10);
        const clampMesh = makeMesh(`yoke_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matDarkMetal);
        clampMesh.position.set(sx * spreadX * 0.88, yokeBaseY + L.yokeH * 0.90, 0);
        clampMesh.rotation.z = sx * -0.42;
        animGroup.add(clampMesh);
        clampGeo.dispose();

        for (const sz of [-1, 1]) {
            const riv = makeMesh(`yoke_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
            riv.position.set(sx * spreadX * 0.88, yokeBaseY + L.yokeH * 0.90, sz * (L.yokeThickZ * 0.62));
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, L.yokeThickZ * 1.16, 0.010 * S, 2, 2.4), 0.10);
    const badgeHost = makeMesh('yoke_badge_plate', badgeGeo, matDarkMetal);
    badgeHost.position.set(0, yokeBaseY + L.yokeH * 0.44, 0);
    animGroup.add(badgeHost);
    badgeGeo.dispose();

    const badgeDecalMat = makeCanvasDecal('mat_yoke_emblem', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.darkMetal;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (const s of [-1, 1]) {
            ctx2d.beginPath();
            ctx2d.ellipse(w * (0.5 + s * 0.16), h * 0.44, w * 0.16, h * 0.13, s * 0.35, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.ellipse(w * (0.5 + s * 0.12), h * 0.62, w * 0.11, h * 0.10, s * -0.3, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.metal;
        ctx2d.fillRect(w * 0.47, h * 0.32, w * 0.06, h * 0.38);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.34, clipCircle: true });
    mountSurfaceDecal('yoke_emblem_front', badgeHost, badgeDecalMat, [0.032 * S, 0.032 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('yoke_emblem_back', badgeHost, badgeDecalMat, [0.032 * S, 0.032 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Chunky Oval Hoop Rim + Cloth Binding Sleeve + 6 Brass Retainer Clips
    const hoopPts = [];
    const hoopSegs = 28;
    for (let i = 0; i < hoopSegs; i++) {
        const ang = (i / hoopSegs) * Math.PI * 2;
        const tearScale = 1.0 - 0.10 * Math.pow(Math.max(0, -Math.cos(ang)), 1.6);
        const hx = Math.sin(ang) * L.rHoop * tearScale;
        const hy = hoopCenterY + Math.cos(ang) * L.rHoopY;
        hoopPts.push([hx, hy, 0]);
    }
    const hoopGeo = bakeConvexEdgeHighlight(makeTaperedTube(hoopPts, L.rHoopTube, lodSeg(32, 20), lodSeg(10, 8), {
        closed: true, normalHint: [0, 0, 1]
    }), 0.12);
    const hoopMesh = markNamedPart(makeMesh('net_hoop_rim', hoopGeo, matMetal));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const sleevePts = hoopPts.map(([hx, hy]) => [hx * 0.96, hoopCenterY + (hy - hoopCenterY) * 0.96, -0.011 * S]);
    const sleeveGeo = makeTaperedTube(sleevePts, L.rHoopTube * 1.18, lodSeg(28, 18), lodSeg(10, 8), {
        closed: true, normalHint: [0, 0, 1]
    });
    const sleeveMesh = markNamedPart(makeMesh('net_hoop_sleeve', sleeveGeo, matWrap));
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const clipAngles = [0, Math.PI * 0.34, Math.PI * 0.66, -Math.PI * 0.66, -Math.PI * 0.34, Math.PI * 0.17];
    for (const [idx, ang] of clipAngles.entries()) {
        const tearScale = 1.0 - 0.10 * Math.pow(Math.max(0, -Math.cos(ang)), 1.6);
        const cx = Math.sin(ang) * L.rHoop * tearScale;
        const cy = hoopCenterY + Math.cos(ang) * L.rHoopY;
        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, L.rHoopTube * 2.8, 0.005 * S, 2, 2.4), 0.10);
        const clip = makeMesh(`hoop_clip_${idx}`, clipGeo, matMetal);
        clip.position.set(cx, cy, -0.004 * S);
        clip.rotation.z = -ang;
        animGroup.add(clip);
        clipGeo.dispose();
    }

    // 5. Sculpted 3D Lofted Mesh Butterfly Net Bag + 4 Structural Seam Ribs + Stitched Tip Cap
    const evalNetCenter = (u) => {
        const z = -0.012 * S - u * L.netDepth;
        const sagY = -Math.pow(u, 1.55) * L.netDepth * 0.20;
        return [0, hoopCenterY + sagY, z];
    };
    const evalNetRadii = (u) => {
        const profile = u < 0.28
            ? 0.96 - 0.06 * (u / 0.28)
            : 0.90 * Math.cos(((u - 0.28) / 0.72) * Math.PI * 0.44);
        const rx = Math.max(0.022 * S, L.rHoop * profile);
        const ry = Math.max(0.024 * S, L.rHoopY * profile);
        return [rx, ry];
    };

    const netUs = [0.0, 0.18, 0.42, 0.66, 0.86, 1.0];
    const netPath = netUs.map((u) => evalNetCenter(u));
    const netStations = netUs.map((u) => {
        const [rx, ry] = evalNetRadii(u);
        return { t: u, profile: 'circle', scaleX: rx, scaleY: ry };
    });
    const netBagGeo = makeLoftSurface(netPath, netStations, {
        tubularSeg: lodSeg(20, 14), radialSeg: lodSeg(20, 14),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const netBagMesh = markNamedPart(makeMesh('net_mesh_bag', netBagGeo, matNetMesh, true));
    netBagMesh.receiveShadow = false;
    animGroup.add(netBagMesh);
    netBagGeo.dispose();

    const seamAngles = [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];
    for (const [idx, sAng] of seamAngles.entries()) {
        const ribPts = [];
        for (let i = 0; i <= 10; i++) {
            const u = i / 10;
            const [cx, cy, cz] = evalNetCenter(u);
            const [rx, ry] = evalNetRadii(u);
            ribPts.push([
                cx + Math.cos(sAng) * (rx + 0.0025 * S),
                cy + Math.sin(sAng) * (ry + 0.0025 * S),
                cz
            ]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.006 * S, 0.0045 * S, 0.005 * S], lodSeg(14, 10), 6, { capEnds: true });
        animGroup.add(makeMesh(`net_seam_rib_${idx}`, ribGeo, matWrap));
        ribGeo.dispose();
    }

    const [tipX, tipY, tipZ] = evalNetCenter(1.0);
    const [tipRx] = evalNetRadii(1.0);
    const capGeo = makeLatheProfile([
        [0, 0], [tipRx * 1.12, 0.006 * S], [tipRx * 0.92, 0.024 * S],
        [tipRx * 0.45, 0.036 * S], [0, 0.040 * S]
    ], lodSeg(12, 8));
    capGeo.rotateX(-Math.PI * 0.5);
    const tipCap = markNamedPart(makeMesh('net_tip_cap', capGeo, matWrap));
    tipCap.position.set(tipX, tipY, tipZ + 0.012 * S);
    animGroup.add(tipCap);
    capGeo.dispose();

    const bobbleGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    const tipBobble = makeMesh('net_tip_bobble', bobbleGeo, matMetal);
    tipBobble.position.set(tipX, tipY, tipZ - 0.032 * S);
    animGroup.add(tipBobble);
    bobbleGeo.dispose();

    // 6. Optional Field Kit: Telescopic Lock Clamp + Firefly Lure Core + Skinned Wrist Lanyard
    if (hasFieldKit) {
        const lockY = gripRes.topY + L.poleLen * 0.48;
        const lockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.044 * S, 0.010 * S, 2, 2.5), 0.10);
        const lockBody = markNamedPart(makeMesh('pole_telescopic_clamp', lockBodyGeo, matDarkMetal));
        lockBody.position.set(0, lockY, 0);
        animGroup.add(lockBody);
        lockBodyGeo.dispose();

        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.008 * S, -0.020 * S], [0.008 * S, -0.020 * S],
            [0.016 * S, 0.024 * S], [0, 0.032 * S], [-0.016 * S, 0.024 * S]
        ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);
        const wingNut = makeMesh('pole_clamp_wingnut', wingGeo, matMetal);
        wingNut.position.set(0.030 * S, lockY, 0);
        wingNut.rotation.z = -Math.PI * 0.5;
        animGroup.add(wingNut);
        wingGeo.dispose();

        // Asymmetric Firefly Lure Charm under right side of Y-yoke (core_pivot)
        const lurePos = [0.056 * S, yokeBaseY + 0.014 * S, 0.008 * S];
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.012 * S, 0.014 * S, 0.004 * S, 2, 2.4), 0.10);
        const lureBracket = makeMesh('lure_arm_bracket', bracketGeo, matMetal);
        lureBracket.position.set(0.034 * S, yokeBaseY + 0.036 * S, 0.006 * S);
        lureBracket.rotation.z = -0.32;
        animGroup.add(lureBracket);
        bracketGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, lurePos, {
            role: 'energy_core', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const lureCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        corePivot.add(makeMesh('lure_firefly_core', lureCrystalGeo, matLure, false));
        lureCrystalGeo.dispose();

        const domeGeo = new THREE.SphereGeometry(0.025 * S, 12, 10);
        const domeMesh = makeMesh('lure_glass_globe', domeGeo, matGlass, false);
        corePivot.add(domeMesh);
        domeGeo.dispose();

        const capLatheGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.014 * S, 0.010 * S], [0, 0.012 * S]
        ], 10);
        const lureCapTop = makeMesh('lure_cap_top', capLatheGeo, matMetal);
        lureCapTop.position.set(0, 0.020 * S, 0);
        corePivot.add(lureCapTop);
        const lureCapBot = makeMesh('lure_cap_bot', capLatheGeo, matMetal);
        lureCapBot.position.set(0, -0.020 * S, 0);
        lureCapBot.rotation.x = Math.PI;
        corePivot.add(lureCapBot);
        capLatheGeo.dispose();

        // Pommel Ring + Skinned Wrist Lanyard
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const pommelRing = makeMesh('net_pommel_ring', ringGeo, matMetal);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const knotGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        const knotBead = makeMesh('lanyard_knot_bead', knotGeo, matPole);
        knotBead.position.set(0, gripRes.pommelBottomY - 0.026 * S, 0);
        animGroup.add(knotBead);
        knotGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.026 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const lanyard = makeSkinnedTube('net_wrist_lanyard', [
            [0, 0, 0], [0.006 * S, -0.062 * S, -0.010 * S], [0.010 * S, -0.132 * S, -0.014 * S]
        ], [0.012 * S, 0.018 * S, 0.007 * S], matWrap, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of lanyard.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // 7. Standard Blind-Plug Sockets & Analytical Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, gripRes.topY + L.poleLen * 0.26, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, hoopTopY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_net_pole', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_net_hoop_bag',
        type: 'box',
        parentNode: animGroup,
        center: [0, hoopCenterY - L.netDepth * 0.08, -L.netDepth * 0.5],
        halfExtents: [L.rHoop * 1.05, L.rHoopY * 1.05, L.netDepth * 0.56],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}