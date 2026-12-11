// Asset: nautilus | Pack: underwater | OpenPoly3D V1.0 Recipe
// Chambered Nautilus — Logarithmic Spiral Shell, Articulated Hood, Skinned Feelers & Reef Crest

export const meta = {
    id: 'nautilus',
    name: 'Chambered Nautilus',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'spiral_shell_armor', 'bioluminescent_siphuncle'],
    sceneTags: ['aquatic', 'nautilus', 'cephalopod', 'shell', 'underwater', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tiger_pearl', options: ['tiger_pearl', 'abyssal_nacre', 'gilded_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellRadius: { type: 'number', group: 'proportion', default: 0.42, min: 0.34, max: 0.52, step: 0.03 },
        tentacleLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.32, max: 0.58, step: 0.04 },
        crestStyle: { type: 'select', group: 'structure', default: 'barnacle_crown', options: ['smooth_nacre', 'barnacle_crown', 'coral_spikes'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tiger Pearl Nautilus', values: { colorway: 'tiger_pearl', accentColor: '', shellRadius: 0.42, tentacleLength: 0.44, crestStyle: 'barnacle_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Hatchling', values: { colorway: 'tiger_pearl', accentColor: '', shellRadius: 0.34, tentacleLength: 0.32, crestStyle: 'smooth_nacre', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Coral Nautilus', values: { colorway: 'gilded_relic', accentColor: '', shellRadius: 0.52, tentacleLength: 0.58, crestStyle: 'coral_spikes', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Abyssal Biolume', values: { colorway: 'abyssal_nacre', accentColor: '#00E5FF', shellRadius: 0.45, tentacleLength: 0.48, crestStyle: 'barnacle_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Reef Spine Glider', values: { colorway: 'abyssal_nacre', accentColor: '#FF9E2C', shellRadius: 0.40, tentacleLength: 0.52, crestStyle: 'coral_spikes', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_anglerfish', 'coral_reef_arch', 'sea_turtle', 'glowing_jellyfish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeTaperedTube, makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeFaceted,
        makeCreatureHeadLoft, buildStylizedEye, buildCreatureFin, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tiger_pearl', 'abyssal_nacre', 'gilded_relic'], 'tiger_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellRadius = clamp(options.shellRadius, 0.34, 0.52, 0.42);
    const tentacleLength = clamp(options.tentacleLength, 0.32, 0.58, 0.44);
    const crestStyle = pick(options.crestStyle, ['smooth_nacre', 'barnacle_crown', 'coral_spikes'], 'barnacle_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shellRadius, tentacleLength, crestStyle, nightMode, scale: S });

    const PALETTES = {
        tiger_pearl: {
            shell: '#F5EBDC', stripe: '#A8482B', skin: '#E9A88E', hood: '#C96B4B',
            coral: '#D8C7B4', kelp: '#3B8C5A', pearl: '#D4A24C', glow: '#00E5FF', eyeIris: '#263849'
        },
        abyssal_nacre: {
            shell: '#CBDCE6', stripe: '#2E4C6B', skin: '#8FA9C4', hood: '#3D5D7A',
            coral: '#7A828E', kelp: '#2E7D8C', pearl: '#B8C4D0', glow: '#00E5FF', eyeIris: '#0F2537'
        },
        gilded_relic: {
            shell: '#EFE1C6', stripe: '#7E4A24', skin: '#DF9F7D', hood: '#8E4932',
            coral: '#C9B496', kelp: '#4B7F52', pearl: '#D4A24C', glow: '#FF9E2C', eyeIris: '#3A261B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tiger_pearl;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rShell = shellRadius * S;
    const thetaStart = 0.25 * Math.PI;
    const thetaEnd = 3.56 * Math.PI;
    const spiralCenterY = 0.14 * S;
    const spiralCenterZ = -0.10 * S;
    const apertureZ = spiralCenterZ + rShell * Math.cos(thetaEnd);
    const apertureY = spiralCenterY + rShell * Math.sin(thetaEnd);
    const rApertureX = rShell * 0.43;
    const rApertureY = rShell * 0.47;

    const L = strictLayout({
        S,
        rShell,
        thetaStart,
        thetaEnd,
        spiralCenterY,
        spiralCenterZ,
        apertureZ,
        apertureY,
        rApertureX,
        rApertureY,
        headLen: 0.34 * S,
        tentacleLen: tentacleLength * S,
        finSpan: 0.20 * S,
        rEye: 0.056 * S,
        rUmbilicus: rShell * 0.26
    });

    const evalSpiral = (u) => {
        const theta = L.thetaStart + (L.thetaEnd - L.thetaStart) * u;
        const rCenter = L.rShell * (0.14 * Math.pow(7.15, u));
        const rx = rCenter * 0.43;
        const ry = rCenter * 0.47;
        const cy = L.spiralCenterY + rCenter * Math.sin(theta);
        const cz = L.spiralCenterZ + rCenter * Math.cos(theta);
        return { theta, rCenter, rx, ry, cy, cz };
    };

    const evalShellSurface = (u, phiRad, offset = 0) => {
        const sp = evalSpiral(u);
        const cosP = Math.cos(phiRad);
        const sinP = Math.sin(phiRad);
        const radialR = sp.rCenter + (sp.ry + offset) * cosP;
        return [
            (sp.rx + offset) * sinP,
            L.spiralCenterY + radialR * Math.sin(sp.theta),
            L.spiralCenterZ + radialR * Math.cos(sp.theta)
        ];
    };

    // Materials (5-Tier PBR Roughness Ladder: 0.12 -> 0.88)
    const matShell = makeMat('mat_nautilus_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.34, metalness: 0.12,
        clearcoat: 0.35, clearcoatRoughness: 0.24, microKind: 'horn_bone', weathering: 'subtle'
    });
    const matStripe = makeMat('mat_nautilus_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.46, metalness: 0.08, microKind: 'horn_bone'
    });
    const matSkin = makeMat('mat_nautilus_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matHood = makeMat('mat_nautilus_hood', 'secondary_trim', {
        color: pal.hood, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matCoral = makeMat('mat_nautilus_coral', 'stone_mineral', {
        color: pal.coral, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matKelp = makeMat('mat_nautilus_kelp', 'cloth_accent', {
        color: pal.kelp, roughness: 0.66, metalness: 0.02
    });
    const matPearl = makeMat('mat_nautilus_pearl', 'metal_hardware', {
        color: pal.pearl, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.82
    });
    const matGlow = makeMat('mat_nautilus_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matUmbilicusDecal = makeCanvasDecal('mat_nautilus_umbilicus_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        const grad = ctx.createRadialGradient(cx, cy, rMax * 0.1, cx, cy, rMax);
        grad.addColorStop(0, '#2A1D19');
        grad.addColorStop(0.55, pal.stripe);
        grad.addColorStop(1, pal.shell);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(255, 246, 229, 0.82)';
        ctx.lineWidth = Math.max(3, w * 0.032);
        ctx.beginPath();
        for (let i = 0; i <= 64; i++) {
            const t = i / 64;
            const ang = t * Math.PI * 4.2;
            const rad = rMax * 0.08 * Math.pow(9.5, t);
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();

        ctx.strokeStyle = 'rgba(212, 162, 76, 0.65)';
        ctx.lineWidth = Math.max(2, w * 0.018);
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rMax * 0.24, cy + Math.sin(a) * rMax * 0.24);
            ctx.quadraticCurveTo(
                cx + Math.cos(a + 0.25) * rMax * 0.58, cy + Math.sin(a + 0.25) * rMax * 0.58,
                cx + Math.cos(a + 0.12) * rMax * 0.92, cy + Math.sin(a + 0.12) * rMax * 0.92
            );
            ctx.stroke();
        }
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.14 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tiger_pearl;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nautilus_shell) matByName.mat_nautilus_shell.color.set(p.shell);
        if (matByName.mat_nautilus_stripe) matByName.mat_nautilus_stripe.color.set(p.stripe);
        if (matByName.mat_nautilus_skin) matByName.mat_nautilus_skin.color.set(p.skin);
        if (matByName.mat_nautilus_hood) matByName.mat_nautilus_hood.color.set(p.hood);
        if (matByName.mat_nautilus_coral) matByName.mat_nautilus_coral.color.set(p.coral);
        if (matByName.mat_nautilus_kelp) matByName.mat_nautilus_kelp.color.set(p.kelp);
        if (matByName.mat_nautilus_pearl) matByName.mat_nautilus_pearl.color.set(p.pearl);
        if (matByName.mat_nautilus_glow) {
            matByName.mat_nautilus_glow.color.set(g);
            setDayEmissive(matByName.mat_nautilus_glow, g, 0.35);
            setNightEmissive(matByName.mat_nautilus_glow, g, 1.65);
        }
    });

    // Root Kinematic Hierarchy
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-20, 20] }
    }));

    // 1. Primary Logarithmic Spiral Shell
    const whorlProfile = [];
    const profPts = 12;
    for (let i = 0; i < profPts; i++) {
        const a = (i / profPts) * Math.PI * 2;
        const px = Math.sin(a) * (1.0 - 0.12 * Math.max(0, Math.cos(a)));
        const py = Math.cos(a);
        whorlProfile.push([px, py]);
    }

    const shellSteps = 28;
    const shellPath = [];
    const shellStations = [];
    for (let i = 0; i <= shellSteps; i++) {
        const u = i / shellSteps;
        const sp = evalSpiral(u);
        shellPath.push([0, sp.cy, sp.cz]);
        shellStations.push({ t: u, profile: whorlProfile, scaleX: sp.rx, scaleY: sp.ry });
    }
    const shellGeo = makeLoftSurface(shellPath, shellStations, {
        tubularSeg: lodSeg(42, 26), radialSeg: lodSeg(14, 10),
        normalHint: [1, 0, 0], smoothCapNormals: true
    });
    const shellMesh = markNamedPart(makeMesh('nautilus_shell', shellGeo, matShell));
    bodyPivot.add(shellMesh);

    // 2. Flared Nacreous Aperture Lip
    const lipPts = [];
    const lipSegs = 16;
    for (let i = 0; i < lipSegs; i++) {
        const phi = (i / lipSegs) * Math.PI * 2;
        lipPts.push(evalShellSurface(0.992, phi, 0.010 * S));
    }
    const lipGeo = makeTaperedTube(lipPts, 0.022 * S, lodSeg(24, 14), lodSeg(8, 6), { closed: true });
    bodyPivot.add(markNamedPart(makeMesh('nautilus_aperture_lip', lipGeo, matPearl)));
    lipGeo.dispose();

    // 3. Dorsal Keel Ridge (Back-3/4 & Top-Down Polish)
    const keelPts = [];
    const keelRadii = [];
    for (let i = 0; i <= 14; i++) {
        const u = 0.42 + (i / 14) * 0.56;
        keelPts.push(evalShellSurface(u, 0, -0.004 * S));
        keelRadii.push((0.012 + 0.016 * (i / 14)) * S);
    }
    const keelGeo = makeTaperedTube(keelPts, keelRadii, lodSeg(22, 12), 6, { profile: 'd_trim' });
    bodyPivot.add(makeMesh('nautilus_dorsal_keel', keelGeo, matPearl));
    keelGeo.dispose();

    // 4. Sculpted Tiger-Stripe Chamber Ribs (8 Wrapped Bands)
    for (let k = 0; k < 8; k++) {
        const uBand = 0.48 + (k / 7) * 0.46;
        const sp = evalSpiral(uBand);
        const ribPts = [];
        const ribRadii = [];
        const spanHalf = 0.56 * Math.PI;
        for (let j = 0; j <= 8; j++) {
            const frac = j / 8;
            const phi = -spanHalf + frac * spanHalf * 2;
            const waveU = clamp(uBand + Math.sin(frac * Math.PI) * 0.014, 0.44, 0.97, uBand);
            ribPts.push(evalShellSurface(waveU, phi, 0.003 * S));
            const taper = Math.sin(frac * Math.PI);
            ribRadii.push((0.008 + 0.014 * taper) * (sp.rCenter / L.rShell) * S);
        }
        const ribGeo = makeTaperedTube(ribPts, ribRadii, 10, 6);
        bodyPivot.add(makeMesh(`nautilus_stripe_${k + 1}`, ribGeo, matStripe));
        ribGeo.dispose();
    }

    // 5. Recessed Umbilicus Bosses + Circular Spiral Decals + Biolume Pearls
    const bossProfile = [
        [0, 0],
        [L.rUmbilicus * 1.05, 0],
        [L.rUmbilicus * 0.96, 0.024 * S],
        [L.rUmbilicus * 0.72, 0.032 * S],
        [0, 0.032 * S]
    ];
    const bossBaseGeo = makeLatheProfile(bossProfile, lodSeg(16, 10));
    const pearlGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 1));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const boss = markNamedPart(makeMesh(`nautilus_umbilicus_${side}`, bossBaseGeo, matStripe));
        boss.position.set(sgn * (L.rShell * 0.24), L.spiralCenterY, L.spiralCenterZ);
        boss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        bodyPivot.add(boss);

        mountSurfaceDecal(`nautilus_umbilicus_decal_${side}`, boss, matUmbilicusDecal,
            [L.rUmbilicus * 1.24, L.rUmbilicus * 1.24],
            { face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: false }
        );

        const pearl = makeMesh(`nautilus_pearl_${side}`, pearlGeo, matGlow, false);
        pearl.position.set(sgn * (L.rShell * 0.24 + 0.036 * S), L.spiralCenterY, L.spiralCenterZ);
        bodyPivot.add(pearl);
    }
    bossBaseGeo.dispose();
    pearlGeo.dispose();

    // 6. Ventral Hyponome / Jet Siphon
    const siphonGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [0.048 * S, 0.07 * S], [0.034 * S, 0.14 * S], [0, 0.14 * S]
    ], lodSeg(12, 8));
    const siphon = markNamedPart(makeMesh('nautilus_siphon', siphonGeo, matSkin));
    siphon.position.set(0, L.apertureY - L.rApertureY * 0.62, L.apertureZ + 0.02 * S);
    siphon.rotation.x = Math.PI * 0.56;
    bodyPivot.add(siphon);
    siphonGeo.dispose();

    const siphonRingGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 6, 12);
    const siphonRing = makeMesh('nautilus_siphon_ring', siphonRingGeo, matGlow, false);
    siphonRing.position.set(0, L.apertureY - L.rApertureY * 0.66, L.apertureZ + 0.15 * S);
    siphonRing.rotation.x = 0.18;
    bodyPivot.add(siphonRing);
    siphonRingGeo.dispose();

    // 7. Paired Lateral Stabilizer Finlets (aquatic_flyer contract)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const finAnchor = evalShellSurface(0.95, sgn * 0.48 * Math.PI, -0.015 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, finAnchor, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-22, 22] }
        }));
        buildCreatureFin(`nautilus_fin_${side}`, null, matHood, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.07 * S, zEnd: -0.07 * S, finSpan: L.finSpan, sweepBack: 0.10 * S,
            rayMat: matGlow, parent: finPivot
        });
    }

    // 8. Cephalopod Head, Hinged Operculum Hood & Pinhole Eyes
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, L.apertureY + 0.01 * S, L.apertureZ - 0.02 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-28, 28], z: [-14, 14] }
    }));

    const headSpec = {
        headProfile: 'gastropod_soft',
        headLen: L.headLen,
        craniumW: L.rApertureX * 1.56,
        craniumH: L.rApertureY * 1.28,
        snoutW: L.rApertureX * 1.18,
        snoutH: L.rApertureY * 0.92,
        snoutDrop: 0.02 * S
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('nautilus_head', headGeo, matSkin));
    headPivot.add(headMesh);

    const hoodPivot = markNamedPart(mountPivotAtLocal('hood_pivot', headPivot, [0, L.rApertureY * 0.56, 0.02 * S], {
        role: 'operculum_hood', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 38] }
    }));
    const hoodOffset = makeOffsetGroup(hoodPivot, 'hood_offset', { rot: [0.22, 0, 0], pos: [0, 0.01 * S, 0.10 * S] });
    const hoodGeo = makeRoundedBox(L.rApertureX * 1.72, 0.085 * S, 0.25 * S, 0.036 * S, {
        segments: lodSeg(4, 2), smoothness: 2.4, taper: 0.80, taperAnchor: 'bottom'
    });
    hoodOffset.add(markNamedPart(makeMesh('nautilus_hood', hoodGeo, matHood)));
    hoodGeo.dispose();

    const tubPositions = [
        [-0.065, 0.036, 0.04, 0.024],
        [0.055, 0.038, 0.02, 0.028],
        [-0.025, 0.042, -0.04, 0.022],
        [0.072, 0.030, -0.05, 0.020]
    ];
    tubPositions.forEach(([tx, ty, tz, tr], idx) => {
        const blobGeo = makeSmoothBlob(tr * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleY: 0.65, seed: 31 + idx * 7 });
        const tub = makeMesh(`nautilus_hood_node_${idx + 1}`, blobGeo, matShell);
        tub.position.set(tx * S, ty * S, tz * S);
        hoodOffset.add(tub);
        blobGeo.dispose();
    });

    const orbitGeo = makeLatheProfile([
        [0, 0], [L.rEye * 1.24, 0], [L.rEye * 1.18, 0.022 * S], [L.rEye * 0.82, 0.026 * S], [0, 0.020 * S]
    ], lodSeg(14, 8));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeX = sgn * (L.rApertureX * 0.72);
        const eyeY = 0.015 * S;
        const eyeZ = L.headLen * 0.42;

        const orbit = makeMesh(`nautilus_orbit_${side}`, orbitGeo, matHood);
        orbit.position.set(eyeX - sgn * 0.014 * S, eyeY, eyeZ);
        orbit.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        orbit.rotation.y = sgn * 0.24;
        headPivot.add(orbit);

        const eye = buildStylizedEye(`nautilus_eye_${side}`, {
            radius: L.rEye,
            irisColor: pal.eyeIris,
            scleraColor: '#FFF6E5',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.hood
        });
        eye.group.position.set(eyeX, eyeY, eyeZ);
        eye.group.rotation.y = sgn * (Math.PI * 0.42);
        headPivot.add(eye.group);
    }
    orbitGeo.dispose();

    // 9. Skinned Hero Feelers + Sculpted Tentacle Crown (Cirri)
    const tipBeadGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fPivot = markNamedPart(makeBonePivot(`tentacle_${side}_pivot`, headPivot, [
            sgn * (L.rApertureX * 0.42), -0.02 * S, L.headLen * 0.62
        ], {
            role: 'tentacle_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-30, 30], y: [-35, 35], z: [-20, 20] }
        }));

        const feelerPts = [
            [0, 0, -0.02 * S],
            [sgn * 0.05 * S, -0.01 * S, L.tentacleLen * 0.34],
            [sgn * 0.11 * S, 0.03 * S, L.tentacleLen * 0.72],
            [sgn * 0.07 * S, 0.07 * S, L.tentacleLen * 1.08]
        ];
        const feelerRadii = [0.026 * S, 0.021 * S, 0.014 * S, 0.007 * S];
        const feelerRig = makeSkinnedTube(`nautilus_feeler_${side}`, feelerPts, feelerRadii, matSkin, {
            boneCount: 3, bonePrefix: `tentacle_${side}`, parent: fPivot,
            tubularSeg: lodSeg(16, 10), radialSeg: lodSeg(8, 6)
        });
        for (const b of feelerRig.bones) {
            registerJoint(b, { role: 'tentacle_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 28], y: [-32, 32] } });
        }
        const tipBead = makeMesh(`nautilus_feeler_tip_${side}`, tipBeadGeo, matGlow, false);
        tipBead.position.set(feelerRig.tipLocalPos[0], feelerRig.tipLocalPos[1], feelerRig.tipLocalPos[2]);
        feelerRig.tipBone.add(tipBead);
    }
    tipBeadGeo.dispose();

    const cirriSpecs = [
        { x: 0.085, y: 0.035, outX: 0.14, endY: 0.05, lenMult: 0.86 },
        { x: -0.085, y: 0.035, outX: -0.14, endY: 0.06, lenMult: 0.84 },
        { x: 0.062, y: -0.015, outX: 0.10, endY: -0.06, lenMult: 0.94 },
        { x: -0.062, y: -0.015, outX: -0.10, endY: -0.05, lenMult: 0.92 },
        { x: 0.030, y: -0.052, outX: 0.04, endY: -0.10, lenMult: 0.78 },
        { x: -0.030, y: -0.052, outX: -0.04, endY: -0.09, lenMult: 0.80 }
    ];
    cirriSpecs.forEach((c, idx) => {
        const jx = (rand() - 0.5) * 0.018 * S;
        const jy = (rand() - 0.5) * 0.018 * S;
        const tLen = L.tentacleLen * c.lenMult;
        const pts = [
            [c.x * S, c.y * S, L.headLen * 0.56],
            [(c.x + c.outX * 0.42) * S + jx, (c.y + c.endY * 0.30) * S + jy, L.headLen * 0.56 + tLen * 0.42],
            [(c.x + c.outX * 0.88) * S + jx, (c.y + c.endY * 0.75) * S + jy, L.headLen * 0.56 + tLen * 0.80],
            [(c.x + c.outX * 0.65) * S, (c.y + c.endY * 1.10) * S, L.headLen * 0.56 + tLen]
        ];
        const tGeo = makeTaperedTube(pts, [0.020 * S, 0.015 * S, 0.010 * S, 0.005 * S], lodSeg(12, 8), 6);
        headPivot.add(makeMesh(`nautilus_tentacle_${idx + 1}`, tGeo, idx % 2 === 0 ? matSkin : matHood));
        tGeo.dispose();
    });

    // 10. Structure Knob (`crestStyle`) + Hero Asymmetry
    if (crestStyle === 'barnacle_crown') {
        const barnacles = [
            { u: 0.68, phi: 0.24, rBase: 0.046, h: 0.044 },
            { u: 0.72, phi: 0.42, rBase: 0.034, h: 0.032 },
            { u: 0.64, phi: 0.10, rBase: 0.038, h: 0.036 },
            { u: 0.76, phi: 0.16, rBase: 0.030, h: 0.028 },
            { u: 0.58, phi: -0.22, rBase: 0.032, h: 0.030 }
        ];
        barnacles.forEach((b, idx) => {
            const bGeo = makeLatheProfile([
                [0, 0], [b.rBase * S, 0], [b.rBase * 0.72 * S, b.h * 0.75 * S],
                [b.rBase * 0.52 * S, b.h * S], [b.rBase * 0.30 * S, b.h * 0.78 * S], [0, b.h * 0.72 * S]
            ], 8);
            const pt = evalShellSurface(b.u, b.phi, -0.016 * S);
            const ptOut = evalShellSurface(b.u, b.phi, 0.06 * S);
            const bMesh = makeMesh(`nautilus_barnacle_${idx + 1}`, bGeo, matCoral);
            bMesh.position.set(pt[0], pt[1], pt[2]);
            const dir = new THREE.Vector3(ptOut[0] - pt[0], ptOut[1] - pt[1], ptOut[2] - pt[2]).normalize();
            bMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
            bodyPivot.add(bMesh);
            bGeo.dispose();
        });

        const kStart = evalShellSurface(0.84, -0.34, -0.010 * S);
        const kelpGeo = makeTaperedTube([
            kStart,
            [kStart[0] - 0.06 * S, kStart[1] - 0.04 * S, kStart[2] - 0.12 * S],
            [kStart[0] - 0.03 * S, kStart[1] - 0.09 * S, kStart[2] - 0.25 * S],
            [kStart[0] - 0.07 * S, kStart[1] - 0.11 * S, kStart[2] - 0.36 * S]
        ], [0.018 * S, 0.024 * S, 0.018 * S, 0.005 * S], 12, 6, { profile: 'ribbon', aspect: 0.32, normalHint: [0, 1, 0] });
        bodyPivot.add(markNamedPart(makeMesh('nautilus_kelp_ribbon', kelpGeo, matKelp)));
        kelpGeo.dispose();
    } else if (crestStyle === 'coral_spikes') {
        for (let i = 0; i < 5; i++) {
            const u = 0.56 + i * 0.085;
            const p0 = evalShellSurface(u, 0, -0.018 * S);
            const pOut = evalShellSurface(u, 0, 0.11 * S);
            const dx = pOut[0] - p0[0];
            const dy = pOut[1] - p0[1];
            const dz = pOut[2] - p0[2];
            const spineGeo = makeTaperedTube([
                p0,
                [p0[0] + dx * 0.55, p0[1] + dy * 0.55, p0[2] + dz * 0.55 - 0.02 * S],
                [p0[0] + dx * 1.05, p0[1] + dy * 1.05, p0[2] + dz * 1.05 - 0.05 * S]
            ], [0.026 * S, 0.016 * S, 0.004 * S], 8, 6);
            bodyPivot.add(makeMesh(`nautilus_coral_spine_${i + 1}`, spineGeo, i % 2 === 0 ? matCoral : matPearl));
            spineGeo.dispose();
        }
        const fanRoot = evalShellSurface(0.74, 0.38, -0.014 * S);
        const fanA = makeTaperedTube([
            fanRoot,
            [fanRoot[0] + 0.07 * S, fanRoot[1] + 0.06 * S, fanRoot[2] - 0.03 * S],
            [fanRoot[0] + 0.12 * S, fanRoot[1] + 0.12 * S, fanRoot[2] - 0.07 * S]
        ], [0.018 * S, 0.012 * S, 0.005 * S], 8, 6);
        bodyPivot.add(makeMesh('nautilus_seafan_a', fanA, matGlow, false));
        fanA.dispose();

        const fanB = makeTaperedTube([
            [fanRoot[0] + 0.04 * S, fanRoot[1] + 0.04 * S, fanRoot[2] - 0.02 * S],
            [fanRoot[0] + 0.11 * S, fanRoot[1] + 0.05 * S, fanRoot[2] - 0.08 * S],
            [fanRoot[0] + 0.15 * S, fanRoot[1] + 0.07 * S, fanRoot[2] - 0.13 * S]
        ], [0.014 * S, 0.009 * S, 0.004 * S], 8, 6);
        bodyPivot.add(makeMesh('nautilus_seafan_b', fanB, matCoral));
        fanB.dispose();
    } else {
        // smooth_nacre: subtle asymmetric pearl-growth charm on right flank
        const charmPt = evalShellSurface(0.78, -0.32, -0.008 * S);
        const charmGeo = makeSmoothBlob(0.030 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleY: 0.72, seed: 19 });
        const charm = makeMesh('nautilus_pearl_blister', charmGeo, matPearl);
        charm.position.set(charmPt[0], charmPt[1], charmPt[2]);
        bodyPivot.add(charm);
        charmGeo.dispose();

        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0));
        const gem = makeMesh('nautilus_pearl_spark', gemGeo, matGlow, false);
        gem.position.set(charmPt[0] - 0.022 * S, charmPt[1] + 0.012 * S, charmPt[2] + 0.012 * S);
        bodyPivot.add(gem);
        gemGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, L.rApertureY * 0.82, 0.10 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headPivot, [0, -0.04 * S, L.headLen * 0.85], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider([shellMesh], { name: 'col_nautilus_shell', type: 'sphere', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider([headMesh], { name: 'col_nautilus_head', type: 'box', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            tailLength: Number(L.tentacleLen.toFixed(4))
        }
    });
}