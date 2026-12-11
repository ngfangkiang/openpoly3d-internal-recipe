// Asset: ammunition_belt_chain | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Heavy linked-cartridge ammunition belt with M13-style disintegrating steel links, hinged starter feed tab & optional tactical feed cradle.
// 4-View polished vinyl-chibi tactical hardware | Zero-floating floor contact | Localized night tracer & telemetry accents.

export const meta = {
    id: 'ammunition_belt_chain',
    name: 'Ammunition Belt Chain',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'ammo_resupply', 'linked_belt'],
    sceneTags: ['ammunition', 'ammo_belt', 'chain', 'cartridge', 'tactical', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_olive', options: ['brass_olive', 'steel_tactical', 'plasma_cyber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roundCount: { type: 'number', group: 'structure', default: 10, min: 6, max: 14, step: 2 },
        beltStyle: { type: 'select', group: 'structure', default: 's_curve', options: ['s_curve', 'coiled_arc'] },
        hasFeedCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brass Belt & Feed Cradle', values: { colorway: 'brass_olive', accentColor: '', roundCount: 10, beltStyle: 's_curve', hasFeedCradle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Bare Belt', values: { colorway: 'steel_tactical', accentColor: '', roundCount: 6, beltStyle: 's_curve', hasFeedCradle: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Coiled Belt Rig', values: { colorway: 'brass_olive', accentColor: '', roundCount: 14, beltStyle: 'coiled_arc', hasFeedCradle: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cyber Tracer Belt', values: { colorway: 'plasma_cyber', accentColor: '#00E5FF', roundCount: 10, beltStyle: 'coiled_arc', hasFeedCradle: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coiled Tactical Chain', values: { colorway: 'steel_tactical', accentColor: '#FF9E2C', roundCount: 12, beltStyle: 'coiled_arc', hasFeedCradle: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_ammo_crate', 'heavy_rotary_minigun', 'field_bandolier_pack', 'spent_shell_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, smooth01, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_olive', 'steel_tactical', 'plasma_cyber'], 'brass_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roundCount = clampInt(options.roundCount, 6, 14, 10);
    const beltStyle = pick(options.beltStyle, ['s_curve', 'coiled_arc'], 's_curve');
    const hasFeedCradle = options.hasFeedCradle !== undefined ? Boolean(options.hasFeedCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, roundCount, beltStyle, hasFeedCradle, nightMode, scale: S });

    inferPropVfxRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags });

    const PALETTES = {
        brass_olive: { casing: '#D4A24C', bullet: '#C87544', link: '#3A414A', cradle: '#4E6142', strap: '#5A3A22', trim: '#7A828E', tracer: '#FF4B3E' },
        steel_tactical: { casing: '#B8C4D0', bullet: '#8E99A8', link: '#2E333B', cradle: '#3E4652', strap: '#383B40', trim: '#D4A24C', tracer: '#FF9E2C' },
        plasma_cyber: { casing: '#525964', bullet: '#9AA8B8', link: '#252A32', cradle: '#2B3342', strap: '#1E2430', trim: '#8FD3F4', tracer: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.brass_olive;
    const tracerHex = resolveHex(accentColor, pal.tracer);

    const L = strictLayout({
        S,
        roundCount,
        pitch: 0.044 * S,
        rCase: 0.0155 * S,
        rNeck: 0.0108 * S,
        caseLen: 0.128 * S,
        bulletLen: 0.064 * S,
        roundBaseZ: -0.084 * S,
        roundTipZ: 0.108 * S,
        linkThick: 0.0042 * S,
        rPin: 0.0052 * S,
        cradleDeckY: 0.042 * S,
        cradleHalfW: Math.min((roundCount - 1) * 0.044 * S * 0.34, 0.128 * S),
        rRoller: 0.011 * S
    });

    const matCasing = makeMat('mat_ammo_casing', 'metal_hardware', {
        color: pal.casing, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBullet = makeMat('mat_ammo_bullet', 'secondary_trim', {
        color: pal.bullet, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matLink = makeMat('mat_ammo_link', 'metal_hardware', {
        color: pal.link, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.80, microKind: 'metal', aoAxis: 'uniform'
    });
    const matCradle = makeMat('mat_ammo_cradle', 'primary_surface', {
        color: pal.cradle, roughness: 0.72, metalness: 0.08, microKind: 'panel_lines'
    });
    const matStrap = makeMat('mat_ammo_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matTrim = makeMat('mat_ammo_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86
    });
    const matTracer = makeMat('mat_ammo_tracer', 'emissive_core', {
        color: tracerHex, roughness: 0.14, metalness: 0.12,
        emissive: tracerHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: tracerHex, dayEmissiveIntensity: 0.32,
        nightEmissive: tracerHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_olive;
        const tHex = rHex(applied.accentColor, p.tracer);
        if (matByName.mat_ammo_casing) matByName.mat_ammo_casing.color.set(p.casing);
        if (matByName.mat_ammo_bullet) matByName.mat_ammo_bullet.color.set(p.bullet);
        if (matByName.mat_ammo_link) matByName.mat_ammo_link.color.set(p.link);
        if (matByName.mat_ammo_cradle) matByName.mat_ammo_cradle.color.set(p.cradle);
        if (matByName.mat_ammo_strap) matByName.mat_ammo_strap.color.set(p.strap);
        if (matByName.mat_ammo_trim) matByName.mat_ammo_trim.color.set(p.trim);
        if (matByName.mat_ammo_tracer) {
            matByName.mat_ammo_tracer.color.set(tHex);
            setDayEmissive(matByName.mat_ammo_tracer, tHex, 0.32);
            setNightEmissive(matByName.mat_ammo_tracer, tHex, 1.50);
        }
    });

    const spanX = (L.roundCount - 1) * L.pitch;
    const arcSpan = Math.min(Math.PI * 0.68, L.roundCount * 0.145);
    const rArc = Math.max(0.20 * S, spanX / Math.max(0.35, arcSpan));

    const evalBeltPose = (idx) => {
        const t = L.roundCount > 1 ? (idx / (L.roundCount - 1)) * 2 - 1 : 0;
        let x = 0;
        let z = 0;
        let yaw = 0;
        if (beltStyle === 'coiled_arc') {
            const ang = t * arcSpan * 0.5;
            x = Math.sin(ang) * rArc;
            z = (Math.cos(ang) - 1) * rArc + 0.032 * S;
            yaw = ang;
        } else {
            x = t * spanX * 0.5;
            const k = Math.PI * 0.85;
            const amp = 0.048 * S;
            z = Math.sin(t * k) * amp;
            const dzdx = (Math.cos(t * k) * k * amp) / Math.max(0.01, spanX * 0.5);
            yaw = -Math.atan(dzdx);
        }
        let y = L.rCase + L.linkThick;
        if (hasFeedCradle) {
            const ax = Math.abs(x);
            const lift = 1 - smooth01((ax - (L.cradleHalfW + 0.008 * S)) / (0.072 * S));
            y += lift * L.cradleDeckY;
        }
        return { x, y, z, yaw };
    };

    const casingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.roundBaseZ],
        [L.rCase * 1.04, L.roundBaseZ],
        [L.rCase * 1.04, L.roundBaseZ + 0.006 * S],
        [L.rCase * 0.84, L.roundBaseZ + 0.008 * S],
        [L.rCase * 0.84, L.roundBaseZ + 0.015 * S],
        [L.rCase, L.roundBaseZ + 0.018 * S],
        [L.rCase * 0.96, L.roundBaseZ + L.caseLen * 0.78],
        [L.rNeck, L.roundBaseZ + L.caseLen * 0.90],
        [L.rNeck, L.roundBaseZ + L.caseLen],
        [0, L.roundBaseZ + L.caseLen]
    ], 12));
    casingGeo.rotateX(Math.PI * 0.5);

    const bulletStartZ = L.roundBaseZ + L.caseLen - 0.004 * S;
    const bulletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, bulletStartZ],
        [L.rNeck * 0.96, bulletStartZ],
        [L.rNeck * 0.96, bulletStartZ + L.bulletLen * 0.28],
        [L.rNeck * 0.76, bulletStartZ + L.bulletLen * 0.62],
        [L.rNeck * 0.36, bulletStartZ + L.bulletLen * 0.88],
        [0, bulletStartZ + L.bulletLen]
    ], 12));
    bulletGeo.rotateX(Math.PI * 0.5);

    const tracerCapGeo = makeLatheProfile([
        [0, bulletStartZ + L.bulletLen * 0.58],
        [L.rNeck * 0.82, bulletStartZ + L.bulletLen * 0.58],
        [L.rNeck * 0.42, bulletStartZ + L.bulletLen * 0.86],
        [0, bulletStartZ + L.bulletLen + 0.002 * S]
    ], 10);
    tracerCapGeo.rotateX(Math.PI * 0.5);

    const primerGeo = new THREE.CylinderGeometry(L.rCase * 0.34, L.rCase * 0.34, 0.004 * S, 8);
    primerGeo.rotateX(Math.PI * 0.5);

    const rLinkOut = L.rCase + L.linkThick;
    const linkShellPts = [];
    for (let k = 0; k <= 10; k++) {
        const a = -Math.PI * 0.78 + (k / 10) * Math.PI * 1.56;
        linkShellPts.push([Math.cos(a) * rLinkOut, Math.sin(a) * rLinkOut]);
    }
    for (let k = 10; k >= 0; k--) {
        const a = -Math.PI * 0.78 + (k / 10) * Math.PI * 1.56;
        linkShellPts.push([Math.cos(a) * (L.rCase - 0.001 * S), Math.sin(a) * (L.rCase - 0.001 * S)]);
    }
    const linkRearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(linkShellPts, 0.022 * S, 0.0018 * S, { axis: 'z', bevelSegments: 1 }));
    const linkFrontGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(linkShellPts, 0.018 * S, 0.0018 * S, { axis: 'z', bevelSegments: 1 }));
    const linkSpineGeo = makeRoundedBox(0.010 * S, 0.007 * S, 0.068 * S, 0.002 * S, 1, 2.4);
    const linkBridgeGeo = makeRoundedBox(L.pitch * 0.54, 0.007 * S, 0.024 * S, 0.002 * S, 1, 2.4);
    const hingePinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.064 * S, 8);
    hingePinGeo.rotateX(Math.PI * 0.5);

    const poses = [];
    for (let i = 0; i < L.roundCount; i++) {
        const p = evalBeltPose(i);
        poses.push(p);
        const roundGrp = makeGroup(`ammo_round_${i + 1}`);
        roundGrp.position.set(p.x, p.y, p.z);
        roundGrp.rotation.y = p.yaw;
        animGroup.add(roundGrp);

        const casingMesh = makeMesh(`ammo_casing_${i + 1}`, casingGeo, matCasing);
        if (i === 0 || i === L.roundCount - 1) markNamedPart(casingMesh);
        roundGrp.add(casingMesh);

        const bulletMesh = makeMesh(`ammo_bullet_${i + 1}`, bulletGeo, matBullet);
        roundGrp.add(bulletMesh);

        const primer = makeMesh(`ammo_primer_${i + 1}`, primerGeo, matTrim);
        primer.position.set(0, 0, L.roundBaseZ - 0.0008 * S);
        roundGrp.add(primer);

        const isTracer = (i % 4 === 1) || (i === L.roundCount - 1);
        if (isTracer) {
            roundGrp.add(makeMesh(`ammo_tracer_tip_${i + 1}`, tracerCapGeo, matTracer, false));
        }

        const linkRear = makeMesh(`ammo_link_rear_${i + 1}`, linkRearGeo, matLink);
        linkRear.position.set(0, 0, L.roundBaseZ + 0.036 * S);
        roundGrp.add(linkRear);

        const linkFront = makeMesh(`ammo_link_front_${i + 1}`, linkFrontGeo, matLink);
        linkFront.position.set(0, 0, L.roundBaseZ + 0.090 * S);
        roundGrp.add(linkFront);

        const spine = makeMesh(`ammo_link_spine_${i + 1}`, linkSpineGeo, matLink);
        spine.position.set(0, rLinkOut * 0.92, L.roundBaseZ + 0.062 * S);
        roundGrp.add(spine);

        if (i < L.roundCount - 1) {
            const bridge = makeMesh(`ammo_link_bridge_${i + 1}`, linkBridgeGeo, matLink);
            bridge.position.set(L.pitch * 0.5, rLinkOut * 0.38, L.roundBaseZ + 0.062 * S);
            roundGrp.add(bridge);

            const pin = makeMesh(`ammo_hinge_pin_${i + 1}`, hingePinGeo, matTrim);
            pin.position.set(L.pitch * 0.5, rLinkOut * 0.38, L.roundBaseZ + 0.062 * S);
            roundGrp.add(pin);
        }
    }

    casingGeo.dispose();
    bulletGeo.dispose();
    tracerCapGeo.dispose();
    primerGeo.dispose();
    linkRearGeo.dispose();
    linkFrontGeo.dispose();
    linkSpineGeo.dispose();
    linkBridgeGeo.dispose();
    hingePinGeo.dispose();

    const firstP = poses[0];
    const rearClaspGrp = makeGroup('ammo_rear_clasp');
    rearClaspGrp.position.set(firstP.x, firstP.y, firstP.z);
    rearClaspGrp.rotation.y = firstP.yaw;
    animGroup.add(rearClaspGrp);

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.072 * S, 0.004 * S, 2, 2.4));
    const claspMesh = markNamedPart(makeMesh('ammo_tail_clasp', claspGeo, matLink));
    claspMesh.position.set(-L.rCase - 0.011 * S, 0.002 * S, L.roundBaseZ + 0.062 * S);
    rearClaspGrp.add(claspMesh);
    claspGeo.dispose();

    const rearLoopPts = [
        [-L.rCase - 0.018 * S, 0.002 * S, L.roundBaseZ + 0.044 * S],
        [-L.rCase - 0.036 * S, -0.002 * S, L.roundBaseZ + 0.052 * S],
        [-L.rCase - 0.038 * S, -0.002 * S, L.roundBaseZ + 0.072 * S],
        [-L.rCase - 0.018 * S, 0.002 * S, L.roundBaseZ + 0.080 * S]
    ];
    const rearLoopGeo = makeTaperedTube(rearLoopPts, 0.0038 * S, 10, 6);
    rearClaspGrp.add(makeMesh('ammo_tail_ring', rearLoopGeo, matTrim));
    rearLoopGeo.dispose();

    const lastP = poses[poses.length - 1];
    const tabAnchorX = lastP.x + Math.cos(lastP.yaw) * (L.rCase + 0.008 * S);
    const tabAnchorZ = lastP.z - Math.sin(lastP.yaw) * (L.rCase + 0.008 * S);
    const feedTabPivot = markNamedPart(mountPivotAtLocal('feed_tab_pivot', animGroup, [tabAnchorX, lastP.y, tabAnchorZ], {
        role: 'starter_feed_tab', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-35, 35] }
    }));
    const feedTabOffset = makeOffsetGroup(feedTabPivot, 'feed_tab_offset', { rot: [0, lastP.yaw, -0.10], pos: [0, 0, 0] });

    const tabPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.036 * S], [0.068 * S, -0.026 * S], [0.076 * S, 0], [0.068 * S, 0.026 * S], [0, 0.036 * S]
    ], 0.007 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.005 * S }));
    const tabPlate = markNamedPart(makeMesh('ammo_starter_tab', tabPlateGeo, matLink));
    tabPlate.position.set(0.002 * S, 0.002 * S, L.roundBaseZ + 0.062 * S);
    feedTabOffset.add(tabPlate);
    tabPlateGeo.dispose();

    const pullStrapGeo = makeRoundedBox(0.044 * S, 0.005 * S, 0.028 * S, 0.002 * S, 1, 2.4);
    const pullStrap = makeMesh('ammo_starter_pull_strap', pullStrapGeo, matStrap);
    pullStrap.position.set(0.068 * S, 0.002 * S, L.roundBaseZ + 0.062 * S);
    feedTabOffset.add(pullStrap);
    pullStrapGeo.dispose();

    const tabPinGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.011 * S, 8);
    for (const [ri, rz] of [[1, -0.018 * S], [2, 0.018 * S]]) {
        const riv = makeMesh(`ammo_tab_rivet_${ri}`, tabPinGeo, matTrim);
        riv.position.set(0.022 * S, 0.003 * S, L.roundBaseZ + 0.062 * S + rz);
        feedTabOffset.add(riv);
    }
    tabPinGeo.dispose();

    const matTabDecal = makeCanvasDecal('mat_ammo_tab_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.fillRect(14, 18, w - 28, 12);
        ctx2d.fillRect(14, h - 30, w - 28, 12);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FEED >>', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal('ammo_tab_stencil', tabPlate, matTabDecal, [0.050 * S, 0.026 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: feedTabOffset
    });

    if (hasFeedCradle) {
        let minCradleZ = Infinity;
        let maxCradleZ = -Infinity;
        for (const p of poses) {
            if (Math.abs(p.x) <= L.cradleHalfW + 0.028 * S) {
                const fz = p.z + Math.cos(p.yaw) * L.roundTipZ;
                const bz = p.z + Math.cos(p.yaw) * L.roundBaseZ;
                maxCradleZ = Math.max(maxCradleZ, fz, bz);
                minCradleZ = Math.min(minCradleZ, fz, bz);
            }
        }
        if (!Number.isFinite(minCradleZ)) {
            minCradleZ = L.roundBaseZ;
            maxCradleZ = L.roundTipZ;
        }
        const cradleCenterZ = (minCradleZ + maxCradleZ) * 0.5;
        const cradleInnerD = (maxCradleZ - minCradleZ) + 0.026 * S;
        const cradleW = L.cradleHalfW * 2;
        const cradleWallThick = 0.018 * S;
        const cradleTotalD = cradleInnerD + cradleWallThick * 2;

        const baseTrayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            cradleW, L.cradleDeckY, cradleTotalD, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' }
        ));
        const baseTray = markNamedPart(makeMesh('ammo_cradle_base', baseTrayGeo, matCradle));
        baseTray.position.set(0, L.cradleDeckY * 0.5, cradleCenterZ);
        animGroup.add(baseTray);
        baseTrayGeo.dispose();

        const railH = 0.036 * S;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(cradleW * 0.94, railH, cradleWallThick, 0.004 * S, 2, 2.4));
        const frontRail = markNamedPart(makeMesh('ammo_cradle_rail_front', railGeo, matCradle));
        frontRail.position.set(0, L.cradleDeckY + railH * 0.5 - 0.006 * S, cradleCenterZ + cradleInnerD * 0.5 + cradleWallThick * 0.5);
        animGroup.add(frontRail);

        const backRail = markNamedPart(makeMesh('ammo_cradle_rail_back', railGeo, matCradle));
        backRail.position.set(0, L.cradleDeckY + railH * 0.5 - 0.006 * S, cradleCenterZ - cradleInnerD * 0.5 - cradleWallThick * 0.5);
        animGroup.add(backRail);
        railGeo.dispose();

        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.cradleDeckY * 0.92, 0.024 * S, 0.005 * S, 2, 2.3));
        for (const [sx, sTag] of [[-1, 'l'], [1, 'r']]) {
            for (const [sz, zTag] of [[-1, 'b'], [1, 'f']]) {
                const bmp = makeMesh(`ammo_cradle_bumper_${sTag}_${zTag}`, bumperGeo, matLink);
                bmp.position.set(
                    sx * (cradleW * 0.5 - 0.006 * S),
                    L.cradleDeckY * 0.46,
                    cradleCenterZ + sz * (cradleTotalD * 0.5 - 0.006 * S)
                );
                animGroup.add(bmp);
            }
        }
        bumperGeo.dispose();

        const rollerGeo = new THREE.CylinderGeometry(L.rRoller, L.rRoller, cradleInnerD * 0.92, 10);
        rollerGeo.rotateX(Math.PI * 0.5);
        for (const [sx, tag] of [[-1, 'l'], [1, 'r']]) {
            const roller = markNamedPart(makeMesh(`ammo_cradle_roller_${tag}`, rollerGeo, matTrim));
            roller.position.set(sx * (cradleW * 0.5 + 0.002 * S), L.cradleDeckY - L.rRoller * 0.65, cradleCenterZ);
            animGroup.add(roller);
        }
        rollerGeo.dispose();

        const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.4));
        const ledGeo = new THREE.BoxGeometry(0.014 * S, 0.006 * S, 0.006 * S);
        for (const [sz, tag] of [[1, 'front'], [-1, 'back']]) {
            const zFace = cradleCenterZ + sz * (cradleTotalD * 0.5 + 0.004 * S);
            const latch = makeMesh(`ammo_cradle_latch_${tag}`, latchGeo, matTrim);
            latch.position.set(-cradleW * 0.30, L.cradleDeckY * 0.56, zFace);
            animGroup.add(latch);

            const ledBezel = makeMesh(`ammo_cradle_led_bezel_${tag}`, latchGeo, matLink);
            ledBezel.scale.set(0.75, 0.58, 0.85);
            ledBezel.position.set(cradleW * 0.30, L.cradleDeckY + 0.010 * S, zFace);
            animGroup.add(ledBezel);

            const led = makeMesh(`ammo_cradle_led_${tag}`, ledGeo, matTracer, false);
            led.position.set(cradleW * 0.30, L.cradleDeckY + 0.010 * S, zFace + sz * 0.0045 * S);
            animGroup.add(led);
        }
        latchGeo.dispose();
        ledGeo.dispose();

        const handleY = L.cradleDeckY * 0.52;
        const handleZ = cradleCenterZ - cradleTotalD * 0.5 - 0.016 * S;
        makeStrutBetween('ammo_cradle_handle_bar', [-0.042 * S, handleY, handleZ], [0.042 * S, handleY, handleZ], 0.0055 * S, matStrap, { parent: animGroup });
        makeStrutBetween('ammo_cradle_handle_post_l', [-0.042 * S, handleY, handleZ], [-0.042 * S, handleY, cradleCenterZ - cradleTotalD * 0.5 + 0.008 * S], 0.0045 * S, matLink, { parent: animGroup });
        makeStrutBetween('ammo_cradle_handle_post_r', [0.042 * S, handleY, handleZ], [0.042 * S, handleY, cradleCenterZ - cradleTotalD * 0.5 + 0.008 * S], 0.0045 * S, matLink, { parent: animGroup });

        const matCradleStencil = makeCanvasDecal('mat_ammo_cradle_stencil', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#E6B84C';
            for (let k = 0; k < 4; k++) {
                ctx2d.beginPath();
                ctx2d.moveTo(18 + k * 24, h - 18);
                ctx2d.lineTo(32 + k * 24, 18);
                ctx2d.lineTo(44 + k * 24, 18);
                ctx2d.lineTo(30 + k * 24, h - 18);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 46px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('7.62 LINKED', 136, h * 0.52, w - 156);
        }, { width: 512, height: 128, roughness: 0.42, metalness: 0.10 });
        mountSurfaceDecal('ammo_cradle_front_decal', frontRail, matCradleStencil, [cradleW * 0.62, railH * 0.68], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    const midY = hasFeedCradle ? (L.cradleDeckY + L.rCase) * 0.65 : L.rCase + L.linkThick;
    addSocket('pickup_center', animGroup, [0, midY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('feed_chute_out', feedTabOffset, [0.072 * S, 0.002 * S, L.roundBaseZ + 0.062 * S], [0, 0, 0], { provides: 'ammo_quiver' });
    addAutoCollider(animGroup, { name: 'col_ammo_belt_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}