// Asset: giant_garden_snail | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi giant garden snail with helicospiral shell, soft gastropod head,
// articulated optical eyestalks, labial feelers, and tiered mossy mushroom-lantern flora.

export const meta = {
    id: 'giant_garden_snail',
    name: 'Giant Garden Snail',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['snail', 'gastropod', 'garden', 'insect', 'micro', 'fantasy', 'creature'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'garden_amber', options: ['garden_amber', 'moss_emerald', 'amethyst_dew'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shellScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        stalkLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.46, step: 0.02 },
        floraTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Garden Amber Snail',
            values: { colorway: 'garden_amber', accentColor: '', shellScale: 1.0, stalkLength: 0.34, floraTier: 1, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Meadow Snail',
            values: { colorway: 'garden_amber', accentColor: '', shellScale: 0.84, stalkLength: 0.26, floraTier: 0, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Ancient Moss Leviathan',
            values: { colorway: 'moss_emerald', accentColor: '', shellScale: 1.20, stalkLength: 0.44, floraTier: 2, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Dew Snail',
            values: { colorway: 'amethyst_dew', accentColor: '#00E5FF', shellScale: 1.05, stalkLength: 0.36, floraTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Forest Canopy Snail',
            values: { colorway: 'moss_emerald', accentColor: '#FF9E2C', shellScale: 1.12, stalkLength: 0.30, floraTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['giant_stag_beetle', 'mossy_garden_toadstool', 'dewdrop_lantern_post', 'leaf_cloak_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures, evalCreatureHeadPoint,
        buildCreatureNeck, buildCreatureTail, makeConformedSaddlePad,
        makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeRoundedBox, makeBeveledExtrude,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['garden_amber', 'moss_emerald', 'amethyst_dew'], 'garden_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shellScale = clamp(options.shellScale, 0.82, 1.22, 1.0);
    const stalkLength = clamp(options.stalkLength, 0.24, 0.46, 0.34);
    const floraTier = clampInt(options.floraTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, shellScale, stalkLength, floraTier, nightMode, scale: S });

    const PALETTES = {
        garden_amber: {
            body: '#C6B08E', sole: '#EFE3C8', shell: '#B6773E', band: '#5E381E', trim: '#EEDAB8',
            moss: '#4F8F44', cap: '#D94B3D', capSpot: '#FFF5E1', wood: '#6E4A2E', brass: '#D4A24C',
            glow: '#FFAE38', slime: '#DCEFE8'
        },
        moss_emerald: {
            body: '#9DAE8C', sole: '#E2E9D1', shell: '#6F7D56', band: '#3B482D', trim: '#D6DFC0',
            moss: '#3B7D48', cap: '#E28A2B', capSpot: '#FFF6E2', wood: '#59422B', brass: '#CFA049',
            glow: '#7CE86B', slime: '#D4F0E0'
        },
        amethyst_dew: {
            body: '#A59BB8', sole: '#E6E0F2', shell: '#6E568C', band: '#392852', trim: '#DCD2EE',
            moss: '#3E7A6E', cap: '#D64D8A', capSpot: '#F5E8FF', wood: '#4D3B56', brass: '#B8C4D0',
            glow: '#00E5FF', slime: '#D8F2FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.garden_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: 1.26 * S,
        halfL: 0.63 * S,
        footRx: 0.28 * S,
        footRy: 0.21 * S,
        footMidY: 0.175 * S,
        shellAttachZ: -0.08 * S,
        rShell: 0.52 * shellScale * S,
        neckH: 0.26 * S,
        neckFwd: 0.24 * S,
        headLen: 0.34 * S,
        craniumW: 0.26 * S,
        craniumH: 0.22 * S,
        stalkLen: stalkLength * S,
        feelerLen: 0.14 * S,
        rEye: 0.036 * S,
        floraTier
    });

    const matBody = makeMat('mat_snail_body', 'organic_skin', {
        color: pal.body, roughness: 0.44, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matSole = makeMat('mat_snail_sole', 'organic_skin', {
        color: pal.sole, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matBlush = makeMat('mat_snail_blush', 'organic_skin', {
        color: '#FF8A80', roughness: 0.52, metalness: 0.0, aoMode: 'warm'
    });
    const matShell = makeMat('mat_snail_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.38, metalness: 0.06, clearcoat: 0.32, clearcoatRoughness: 0.28,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matShellBand = makeMat('mat_snail_band', 'secondary_trim', {
        color: pal.band, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
    });
    const matShellTrim = makeMat('mat_snail_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.04, aoMode: 'warm'
    });
    const matMoss = makeMat('mat_snail_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matCap = makeMat('mat_snail_mushroom_cap', 'cloth_accent', {
        color: pal.cap, roughness: 0.50, metalness: 0.02, aoMode: 'warm'
    });
    const matCapSpot = makeMat('mat_snail_mushroom_spot', 'secondary_trim', {
        color: pal.capSpot, roughness: 0.62, metalness: 0.0
    });
    const matWood = makeMat('mat_snail_twig', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_snail_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEye = makeMat('mat_snail_eye', 'glass_clear', {
        color: '#191C24', roughness: 0.08, metalness: 0.12, clearcoat: 0.9, clearcoatRoughness: 0.06
    });
    const matCatchlight = makeMat('mat_snail_catchlight', 'glass_clear', {
        color: '#FFFFFF', roughness: 0.06, metalness: 0.0, emissive: '#FFFFFF', emissiveIntensity: 0.35
    });
    const matSlime = makeMat('mat_snail_slime', 'glass_clear', {
        color: pal.slime, roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.50,
        depthWrite: false, clearcoat: 0.95, clearcoatRoughness: 0.05
    });
    const matGlow = makeMat('mat_snail_dew_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matShellDecal = makeCanvasDecal('mat_snail_shell_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = 'rgba(255, 244, 218, 0.72)';
        ctx.lineWidth = w * 0.032;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i <= 72; i++) {
            const u = i / 72;
            const ang = u * Math.PI * 4.4;
            const rad = w * (0.06 + u * 0.34);
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 232, 185, 0.58)';
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2 + 0.3;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * w * 0.26, cy + Math.sin(a) * h * 0.26, w * 0.024, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.garden_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snail_body) matByName.mat_snail_body.color.set(p.body);
        if (matByName.mat_snail_sole) matByName.mat_snail_sole.color.set(p.sole);
        if (matByName.mat_snail_shell) matByName.mat_snail_shell.color.set(p.shell);
        if (matByName.mat_snail_band) matByName.mat_snail_band.color.set(p.band);
        if (matByName.mat_snail_trim) matByName.mat_snail_trim.color.set(p.trim);
        if (matByName.mat_snail_moss) matByName.mat_snail_moss.color.set(p.moss);
        if (matByName.mat_snail_mushroom_cap) matByName.mat_snail_mushroom_cap.color.set(p.cap);
        if (matByName.mat_snail_mushroom_spot) matByName.mat_snail_mushroom_spot.color.set(p.capSpot);
        if (matByName.mat_snail_twig) matByName.mat_snail_twig.color.set(p.wood);
        if (matByName.mat_snail_brass) matByName.mat_snail_brass.color.set(p.brass);
        if (matByName.mat_snail_slime) matByName.mat_snail_slime.color.set(p.slime);
        if (matByName.mat_snail_dew_glow) {
            matByName.mat_snail_dew_glow.color.set(g);
            setDayEmissive(matByName.mat_snail_dew_glow, g, 0.22);
            setNightEmissive(matByName.mat_snail_dew_glow, g, 1.45);
        }
        if (matByName.mat_snail_shell_decal) {
            setNightEmissive(matByName.mat_snail_shell_decal, g, 0.55);
        }
    });

    // 1. Primary Muscular Gastropod Foot & Soft Body
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.footMidY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-28, 28], z: [-10, 10] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.footRx, L.footRy, 0.94, 0.84, 0.014 * S, {
        dorsalRidge: 0.0, sternalKeel: 0.0, bellyFlat: 0.34
    });
    const bodyMesh = markNamedPart(makeMesh('snail_foot_body', torsoSpec.makeTorsoGeo({ tubularSeg: 24, radialSeg: 16 }), matBody));
    bodyPivot.add(bodyMesh);

    // Undulating cream pedal sole frills hugging left & right ground edges
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const frillPts = [];
        const frillRads = [];
        const count = 11;
        for (let i = 0; i < count; i++) {
            const u = i / (count - 1);
            const z = -L.halfL * 0.78 + u * L.len * 0.80;
            const s = torsoSpec.evalAtZ(z);
            const wave = Math.sin(u * Math.PI * 5.0) * 0.012 * S;
            frillPts.push([sgn * (s.rx * 0.92 + wave), s.botY + 0.026 * S, z]);
            frillRads.push((0.028 + 0.012 * Math.sin(u * Math.PI)) * S);
        }
        const frillGeo = makeTaperedTube(frillPts, frillRads, 22, 8, { profile: 'd_trim', aspect: 0.72, normalHint: [0, 1, 0] });
        bodyPivot.add(makeMesh(`snail_pedal_frill_${side}`, frillGeo, matSole));
    }

    // Subtle dorsal mantle mottle band ahead of the shell
    const mantlePatchGeo = makeConformedSaddlePad(torsoSpec, L.halfL * 0.16, L.halfL * 0.72, {
        segZ: 8, segA: 10, spanAngleDeg: 82, thickness: 0.004 * S, clearance: -0.0005 * S
    });
    bodyPivot.add(makeMesh('snail_mantle_marking', mantlePatchGeo, matSole));

    // Glossy translucent slime trail cushion beneath the foot
    const slimePts = [
        [0, -L.footMidY + 0.010 * S, -L.halfL * 1.18],
        [0.02 * S, -L.footMidY + 0.010 * S, -L.halfL * 0.55],
        [0, -L.footMidY + 0.010 * S, 0.0],
        [-0.01 * S, -L.footMidY + 0.010 * S, L.halfL * 0.62]
    ];
    const slimeGeo = makeTaperedTube(slimePts, [0.06 * S, 0.22 * S, 0.25 * S, 0.16 * S], 18, 10, {
        profile: 'ribbon', aspect: 0.08, normalHint: [0, 1, 0]
    });
    const slimeMesh = makeMesh('snail_slime_trail', slimeGeo, matSlime, false);
    slimeMesh.userData.aoOccluder = false;
    slimeMesh.receiveShadow = false;
    bodyPivot.add(slimeMesh);

    // Tapered gliding gastropod tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'terrestrial', name: 'snail_tail',
        zAttach: -L.halfL * 0.76,
        points: [
            [0, -0.02 * S, 0],
            [0, -0.055 * S, -0.18 * S],
            [0, -0.075 * S, -0.38 * S],
            [0, -0.082 * S, -0.52 * S]
        ],
        radii: [0.135 * S, 0.095 * S, 0.052 * S, 0.018 * S],
        boneCount: 3, bonePrefix: 'tail', radialSeg: 10
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-24, 24] }
        });
    }

    // 2. Helicospiral Garden Shell (`shell_pivot` -> `shellOffset`)
    const sShellAttach = torsoSpec.evalAtZ(L.shellAttachZ);
    const shellPivot = markNamedPart(makeBonePivot('shell_pivot', bodyPivot, [0, sShellAttach.topY - 0.045 * S, L.shellAttachZ], {
        role: 'shell_bob', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-14, 14], z: [-10, 10] }
    }));
    const shellOffset = makeBoneOffset(shellPivot, 'shell_tilt_offset', [0.14, 0, -0.07], [0, 0, 0], { isPreview: false });

    const shellCy = L.rShell * 0.86;
    const shellCz = -L.rShell * 0.06;
    const thetaEnd = -Math.PI * 0.42;
    const spiralTurns = 2.15;

    const evalSpiralCenter = (t) => {
        const theta = thetaEnd - (1 - t) * spiralTurns * Math.PI * 2;
        const rho = L.rShell * (0.075 + 0.565 * Math.pow(t, 1.32));
        const rTube = L.rShell * (0.062 + 0.365 * Math.pow(t, 1.42));
        const x = L.rShell * 0.50 * Math.pow(1 - t, 1.38);
        const y = shellCy + Math.sin(theta) * rho;
        const z = shellCz + Math.cos(theta) * rho;
        return { x, y, z, rTube, theta, rho };
    };

    const shellPts = [];
    const shellRadii = [];
    const shellSteps = 44;
    for (let i = 0; i <= shellSteps; i++) {
        const p = evalSpiralCenter(i / shellSteps);
        shellPts.push([p.x, p.y, p.z]);
        shellRadii.push(p.rTube);
    }
    const shellMainGeo = makeTaperedTube(shellPts, shellRadii, 46, 14, { capEnds: true });
    const shellMainMesh = markNamedPart(makeMesh('snail_shell_main', shellMainGeo, matShell));
    shellOffset.add(shellMainMesh);

    // Sculpted conical spire apex button (+X) & recessed umbilicus boss (-X)
    const apexPt = evalSpiralCenter(0);
    const apexGeo = makeLatheProfile([
        [0, -0.02 * S], [0.065 * S, -0.015 * S], [0.055 * S, 0.030 * S],
        [0.028 * S, 0.068 * S], [0.008 * S, 0.088 * S], [0, 0.092 * S]
    ], 12);
    const apexMesh = makeMesh('snail_shell_apex', apexGeo, matShellBand);
    apexMesh.position.set(apexPt.x - 0.01 * S, apexPt.y, apexPt.z);
    apexMesh.rotation.z = -Math.PI * 0.5;
    shellOffset.add(apexMesh);

    const umbGeo = makeLatheProfile([
        [0, 0], [0.15 * L.rShell, 0.01 * S], [0.22 * L.rShell, 0.05 * S],
        [0.14 * L.rShell, 0.065 * S], [0, 0.04 * S]
    ], 12);
    const umbMesh = makeMesh('snail_shell_umbilicus', umbGeo, matShellBand);
    umbMesh.position.set(-L.rShell * 0.16, shellCy, shellCz);
    umbMesh.rotation.z = Math.PI * 0.5;
    shellOffset.add(umbMesh);

    // Flared cream peristome lip collar framing the shell aperture
    const apPt = evalSpiralCenter(1.0);
    const apPrev = evalSpiralCenter(0.96);
    const apDir = new THREE.Vector3(apPt.x - apPrev.x, apPt.y - apPrev.y, apPt.z - apPrev.z).normalize();
    const apUp = new THREE.Vector3(0, 1, 0);
    const apRight = new THREE.Vector3().crossVectors(apUp, apDir).normalize();
    const apOrthoUp = new THREE.Vector3().crossVectors(apDir, apRight).normalize();

    const lipPts = [];
    const lipSegs = 18;
    const lipRx = apPt.rTube * 1.04;
    const lipRy = apPt.rTube * 0.98;
    for (let i = 0; i < lipSegs; i++) {
        const a = (i / lipSegs) * Math.PI * 2;
        const px = apPt.x + apRight.x * Math.cos(a) * lipRx + apOrthoUp.x * Math.sin(a) * lipRy;
        const py = apPt.y + apRight.y * Math.cos(a) * lipRx + apOrthoUp.y * Math.sin(a) * lipRy;
        const pz = apPt.z + apRight.z * Math.cos(a) * lipRx + apOrthoUp.z * Math.sin(a) * lipRy;
        lipPts.push([px, py, pz]);
    }
    const lipGeo = makeTaperedTube(lipPts, 0.032 * S, 24, 8, { closed: true });
    shellOffset.add(markNamedPart(makeMesh('snail_shell_peristome_lip', lipGeo, matShellTrim)));

    // Twin dark-umber spiral racing stripes along outer whorl
    for (const [bIdx, latAng] of [-0.35, 0.42].entries()) {
        const bandPts = [];
        const bandRads = [];
        for (let i = 0; i <= 26; i++) {
            const t = 0.34 + (i / 26) * 0.65;
            const c = evalSpiralCenter(t);
            const radOut = c.rTube * 0.96;
            const ny = Math.sin(c.theta) * Math.cos(latAng);
            const nz = Math.cos(c.theta) * Math.cos(latAng);
            const nx = Math.sin(latAng);
            bandPts.push([c.x + nx * radOut, c.y + ny * radOut, c.z + nz * radOut]);
            bandRads.push((0.011 + 0.012 * t) * S);
        }
        const bandGeo = makeTaperedTube(bandPts, bandRads, 28, 6, { profile: 'd_trim', aspect: 0.65 });
        shellOffset.add(makeMesh(`snail_shell_band_${bIdx + 1}`, bandGeo, matShellBand));
    }

    // Sculpted shell growth-ridge collars around outer whorl (gives tactile silhouette in back_34 & top_down)
    for (const [rIdx, tRing] of [0.58, 0.72, 0.85, 0.94].entries()) {
        const c0 = evalSpiralCenter(tRing);
        const c1 = evalSpiralCenter(Math.min(1, tRing + 0.025));
        const tang = new THREE.Vector3(c1.x - c0.x, c1.y - c0.y, c1.z - c0.z).normalize();
        const refX = new THREE.Vector3(1, 0, 0);
        const nA = new THREE.Vector3().crossVectors(tang, refX).normalize();
        const nB = new THREE.Vector3().crossVectors(tang, nA).normalize();
        const ringPts = [];
        const rRing = c0.rTube * 1.015;
        for (let k = 0; k < 14; k++) {
            const a = (k / 14) * Math.PI * 2;
            ringPts.push([
                c0.x + (nA.x * Math.cos(a) + nB.x * Math.sin(a)) * rRing,
                c0.y + (nA.y * Math.cos(a) + nB.y * Math.sin(a)) * rRing,
                c0.z + (nA.z * Math.cos(a) + nB.z * Math.sin(a)) * rRing
            ]);
        }
        const ridgeGeo = makeTaperedTube(ringPts, 0.011 * S, 18, 6, { closed: true });
        shellOffset.add(makeMesh(`snail_shell_ridge_${rIdx + 1}`, ridgeGeo, matShellTrim));
    }

    // Botanical spiral canvas decal on the broad -X outer shell flank
    mountSurfaceDecal('snail_shell_flank_decal', shellMainMesh, matShellDecal, [L.rShell * 0.62, L.rShell * 0.62], {
        face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: shellOffset
    });

    // Helper: evaluate outer crown point on whorl at t (for moss, mushrooms, clover, dew lantern)
    const evalShellSurface = (t, latDeg, radialEmbed = 0.015 * S) => {
        const c = evalSpiralCenter(t);
        const lat = (latDeg * Math.PI) / 180;
        const ny = Math.sin(c.theta) * Math.cos(lat);
        const nz = Math.cos(c.theta) * Math.cos(lat);
        const nx = Math.sin(lat);
        const dist = Math.max(0.02 * S, c.rTube - radialEmbed);
        return {
            pos: [c.x + nx * dist, c.y + ny * dist, c.z + nz * dist],
            normal: [nx, ny, nz],
            rTube: c.rTube
        };
    };

    // 3. Tiered Garden Flora & Hero Asymmetry (`floraTier`: 0 = bare, 1 = moss/mushrooms/clover, 2 = +dewdrop lantern & vine)
    if (L.floraTier >= 1) {
        // Asymmetric mossy cushion patches on upper-left & rear whorl
        const mossSpecs = [
            { t: 0.77, lat: -22, r: 0.13 * S, sx: 1.35, sy: 0.42, sz: 1.20 },
            { t: 0.72, lat: -38, r: 0.10 * S, sx: 1.25, sy: 0.44, sz: 1.10 },
            { t: 0.86, lat: 14, r: 0.095 * S, sx: 1.15, sy: 0.40, sz: 1.25 }
        ];
        mossSpecs.forEach((m, idx) => {
            const pt = evalShellSurface(m.t, m.lat, 0.022 * S);
            const mGeo = makeSmoothBlob(m.r, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.2, scaleX: m.sx, scaleY: m.sy, scaleZ: m.sz, seed: 41 + idx * 7 });
            const mMesh = makeMesh(`snail_moss_patch_${idx + 1}`, mGeo, matMoss);
            mMesh.position.set(...pt.pos);
            mMesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...pt.normal).normalize());
            shellOffset.add(mMesh);
        });

        // Trio of sculpted garden toadstools rooted into the mossy shell crown
        const shroomSpecs = [
            { t: 0.78, lat: -20, h: 0.145 * S, rCap: 0.095 * S, tiltX: 0.12, tiltZ: 0.18 },
            { t: 0.75, lat: -34, h: 0.095 * S, rCap: 0.066 * S, tiltX: -0.08, tiltZ: 0.28 },
            { t: 0.81, lat: -6, h: 0.072 * S, rCap: 0.050 * S, tiltX: 0.16, tiltZ: -0.10 }
        ];
        shroomSpecs.forEach((sh, idx) => {
            const pt = evalShellSurface(sh.t, sh.lat, 0.020 * S);
            const gShroom = new THREE.Group();
            gShroom.name = `snail_mushroom_${idx + 1}`;
            gShroom.position.set(...pt.pos);
            gShroom.rotation.set(sh.tiltX + (rand() - 0.5) * 0.08, rand() * Math.PI * 2, sh.tiltZ + (rand() - 0.5) * 0.08);
            const rStem = sh.rCap * 0.26;
            const stemGeo = makeLatheProfile([
                [0, -0.015 * S], [rStem * 1.35, -0.01 * S], [rStem * 1.1, sh.h * 0.35],
                [rStem * 0.82, sh.h * 0.82], [rStem * 0.92, sh.h], [0, sh.h]
            ], 10);
            gShroom.add(makeMesh(`snail_shroom_stem_${idx + 1}`, stemGeo, matShellTrim));

            const capGeo = makeLatheProfile([
                [0, sh.h * 0.84], [sh.rCap * 0.96, sh.h * 0.86], [sh.rCap, sh.h * 0.96],
                [sh.rCap * 0.82, sh.h * 1.24], [sh.rCap * 0.42, sh.h * 1.44], [0, sh.h * 1.50]
            ], 14);
            gShroom.add(makeMesh(`snail_shroom_cap_${idx + 1}`, capGeo, matCap));

            for (let sp = 0; sp < 4; sp++) {
                const sa = (sp / 4) * Math.PI * 2 + idx * 0.7;
                const spotGeo = makeSmoothBlob(sh.rCap * 0.16, { wSeg: 6, hSeg: 5, scaleY: 0.45 });
                const spot = makeMesh(`snail_shroom_spot_${idx + 1}_${sp + 1}`, spotGeo, matCapSpot);
                spot.position.set(Math.cos(sa) * sh.rCap * 0.64, sh.h * 1.18, Math.sin(sa) * sh.rCap * 0.64);
                spot.lookAt(Math.cos(sa) * sh.rCap * 1.6, sh.h * 1.65, Math.sin(sa) * sh.rCap * 1.6);
                gShroom.add(spot);
            }
            shellOffset.add(gShroom);
        });

        // Sprouting 3-leaf garden clover on the rear-right shell shoulder
        const clPt = evalShellSurface(0.85, 16, 0.018 * S);
        const cloverGroup = new THREE.Group();
        cloverGroup.name = 'snail_clover_sprout';
        cloverGroup.position.set(...clPt.pos);
        const clStemGeo = makeTaperedTube([[0, -0.015 * S, 0], [0.01 * S, 0.065 * S, -0.01 * S], [0.02 * S, 0.125 * S, -0.02 * S]], [0.010 * S, 0.008 * S, 0.006 * S], 8, 6);
        cloverGroup.add(makeMesh('snail_clover_stem', clStemGeo, matMoss));
        const leafPts2D = [
            [0, 0], [0.026 * S, 0.018 * S], [0.036 * S, 0.048 * S],
            [0.016 * S, 0.068 * S], [0, 0.056 * S], [-0.016 * S, 0.068 * S],
            [-0.036 * S, 0.048 * S], [-0.026 * S, 0.018 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts2D, 0.008 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S });
        for (let lf = 0; lf < 3; lf++) {
            const lfMesh = makeMesh(`snail_clover_leaf_${lf + 1}`, leafGeo, matMoss);
            lfMesh.position.set(0.02 * S, 0.122 * S, -0.02 * S);
            lfMesh.rotation.set(0.28, (lf / 3) * Math.PI * 2 + 0.4, 0);
            cloverGroup.add(lfMesh);
        }
        shellOffset.add(cloverGroup);
    }

    if (L.floraTier >= 2) {
        // Hero asymmetric arching woody lantern-twig + glowing dewdrop berry over the snail's brow
        const twPt = evalShellSurface(0.75, 22, 0.024 * S);
        const twigPts = [
            twPt.pos,
            [twPt.pos[0] + 0.08 * S, twPt.pos[1] + 0.16 * S, twPt.pos[2] + 0.14 * S],
            [twPt.pos[0] + 0.12 * S, twPt.pos[1] + 0.24 * S, twPt.pos[2] + 0.34 * S],
            [twPt.pos[0] + 0.09 * S, twPt.pos[1] + 0.18 * S, twPt.pos[2] + 0.48 * S]
        ];
        const twigGeo = makeTaperedTube(twigPts, [0.026 * S, 0.020 * S, 0.014 * S, 0.008 * S], 18, 8);
        shellOffset.add(markNamedPart(makeMesh('snail_lantern_twig', twigGeo, matWood)));

        const tip = twigPts[3];
        const hookGeo = makeTaperedTube([
            [tip[0], tip[1] + 0.006 * S, tip[2]],
            [tip[0], tip[1] - 0.055 * S, tip[2]]
        ], [0.006 * S, 0.006 * S], 6, 6);
        shellOffset.add(makeMesh('snail_lantern_stem', hookGeo, matBrass));

        const calyxGeo = makeLatheProfile([
            [0, 0.015 * S], [0.036 * S, 0.012 * S], [0.046 * S, -0.014 * S], [0.022 * S, -0.018 * S], [0, -0.012 * S]
        ], 10);
        const calyxMesh = makeMesh('snail_lantern_calyx', calyxGeo, matBrass);
        calyxMesh.position.set(tip[0], tip[1] - 0.052 * S, tip[2]);
        shellOffset.add(calyxMesh);

        const dewGeo = makeLatheProfile([
            [0, -0.072 * S], [0.038 * S, -0.056 * S], [0.052 * S, -0.028 * S],
            [0.044 * S, 0.012 * S], [0.022 * S, 0.042 * S], [0, 0.052 * S]
        ], 12);
        const dewMesh = markNamedPart(makeMesh('snail_dew_lantern_orb', dewGeo, matGlow));
        dewMesh.position.set(tip[0], tip[1] - 0.095 * S, tip[2]);
        dewMesh.userData.aoOccluder = false;
        shellOffset.add(dewMesh);

        // Coiled garden vine tendril hugging the upper-right shell spire
        const vinePts = [];
        for (let v = 0; v <= 16; v++) {
            const u = v / 16;
            const pt = evalShellSurface(0.42 + u * 0.44, 34 + Math.sin(u * Math.PI * 3) * 14, -0.008 * S);
            vinePts.push(pt.pos);
        }
        const vineGeo = makeTaperedTube(vinePts, 0.011 * S, 20, 6);
        shellOffset.add(makeMesh('snail_shell_vine', vineGeo, matMoss));
    }

    // 4. Articulated Gastropod Neck & Soft Head (`neck_pivot -> head_pivot -> headOffset`)
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matBody, {
        scale: S, name: 'snail_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.135 * S, rMid: 0.115 * S, rTip: 0.095 * S,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 30], y: [-40, 40], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_tilt_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });

    const headSpec = {
        headProfile: 'gastropod_soft',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.craniumW * 0.78,
        snoutH: L.craniumH * 0.68,
        snoutDrop: 0.016 * S
    };
    const headMesh = markNamedPart(makeMesh('snail_head', makeCreatureHeadLoft(headSpec), matBody));
    headOffset.add(headMesh);

    // Strictly gastropod facial setup (omits mammalian cheek eyes & dog rhinarium nose)
    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matBody, trim: matSole }, {
        faceHost: headOffset, archetypeRole: 'gastropod_soft',
        skipEyes: true, skipNose: true, hasArticulatedJaw: false
    });

    // Friendly curved vinyl smile & soft cheek blushes on lower-front snout
    const smilePts = [
        evalCreatureHeadPoint(headSpec, 0.86, -34, -0.002 * S),
        evalCreatureHeadPoint(headSpec, 0.92, -16, -0.004 * S),
        evalCreatureHeadPoint(headSpec, 0.94, 0, -0.005 * S),
        evalCreatureHeadPoint(headSpec, 0.92, 16, -0.004 * S),
        evalCreatureHeadPoint(headSpec, 0.86, 34, -0.002 * S)
    ];
    for (const p of smilePts) p[1] -= 0.022 * S;
    const smileGeo = makeTaperedTube(smilePts, 0.0075 * S, 12, 6);
    headOffset.add(makeMesh('snail_mouth_smile', smileGeo, matShellBand));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bPt = evalCreatureHeadPoint(headSpec, 0.74, sgn * 56, -0.004 * S);
        const blushGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.45 });
        const blushMesh = makeMesh(`snail_cheek_blush_${side}`, blushGeo, matBlush);
        blushMesh.position.set(bPt[0], bPt[1] - 0.014 * S, bPt[2]);
        blushMesh.rotation.y = sgn * 0.55;
        blushMesh.userData.aoOccluder = false;
        headOffset.add(blushMesh);
    }

    // 5. Twin Articulated Optical Eyestalks (`stalk_l/r_pivot`) & Glossy Ommatophore Eyes
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootPt = evalCreatureHeadPoint(headSpec, 0.50, sgn * 34, -0.014 * S);
        const stalkPivot = markNamedPart(makeBonePivot(`stalk_${side}_pivot`, headOffset, rootPt, {
            role: 'eyestalk_sway', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-35, 35], y: [-24, 24], z: [-32, 32] }
        }));
        const asymLift = side === 'l' ? 1.0 : 0.93;
        const stLen = L.stalkLen * asymLift;
        const stalkPts = [
            [0, -0.012 * S, 0],
            [sgn * 0.036 * S, stLen * 0.38, 0.048 * S],
            [sgn * 0.068 * S, stLen * 0.76, 0.072 * S],
            [sgn * 0.076 * S, stLen, 0.068 * S]
        ];
        const stalkRig = makeSkinnedTube(`snail_eyestalk_${side}`, stalkPts, [0.028 * S, 0.021 * S, 0.018 * S, 0.024 * S], matBody, {
            boneCount: 2, bonePrefix: `stalk_${side}`, parent: stalkPivot, radialSeg: 10, tubularSeg: 14
        });
        for (const b of stalkRig.bones) {
            registerJoint(b, {
                role: 'eyestalk_bend', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-30, 30], z: [-25, 25] }
            });
        }

        // Bulbous eye cup + glossy eye sphere + dual anime catchlights on tipBone
        const bulbGeo = makeSmoothBlob(L.rEye * 1.18, { wSeg: 10, hSeg: 8, scaleX: 1.0, scaleY: 1.08, scaleZ: 1.04 });
        const bulbMesh = makeMesh(`snail_eye_bulb_${side}`, bulbGeo, matBody);
        bulbMesh.position.set(...stalkRig.tipLocalPos);
        stalkRig.tipBone.add(bulbMesh);

        const eyeGeo = makeSmoothBlob(L.rEye, { wSeg: 10, hSeg: 8, scaleX: 0.96, scaleY: 1.04, scaleZ: 0.65 });
        const eyeMesh = markNamedPart(makeMesh(`snail_eye_globe_${side}`, eyeGeo, matEye));
        eyeMesh.position.set(stalkRig.tipLocalPos[0], stalkRig.tipLocalPos[1] + 0.002 * S, stalkRig.tipLocalPos[2] + L.rEye * 0.66);
        eyeMesh.userData.aoOccluder = false;
        eyeMesh.userData.aoReceiver = false;
        stalkRig.tipBone.add(eyeMesh);

        const c1Geo = makeRoundedBox(L.rEye * 0.32, L.rEye * 0.32, L.rEye * 0.14, L.rEye * 0.08, 1, 2.4);
        const c1 = makeMesh(`snail_eye_catch1_${side}`, c1Geo, matCatchlight, false);
        c1.position.set(stalkRig.tipLocalPos[0] + sgn * L.rEye * 0.24, stalkRig.tipLocalPos[1] + L.rEye * 0.28, stalkRig.tipLocalPos[2] + L.rEye * 1.18);
        c1.userData.aoOccluder = false;
        stalkRig.tipBone.add(c1);

        const c2Geo = makeRoundedBox(L.rEye * 0.16, L.rEye * 0.16, L.rEye * 0.10, L.rEye * 0.05, 1, 2.4);
        const c2 = makeMesh(`snail_eye_catch2_${side}`, c2Geo, matCatchlight, false);
        c2.position.set(stalkRig.tipLocalPos[0] - sgn * L.rEye * 0.20, stalkRig.tipLocalPos[1] - L.rEye * 0.22, stalkRig.tipLocalPos[2] + L.rEye * 1.16);
        c2.userData.aoOccluder = false;
        stalkRig.tipBone.add(c2);
    }

    // 6. Twin Lower Labial Sensory Feelers on `headOffset`
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fRoot = evalCreatureHeadPoint(headSpec, 0.78, sgn * 48, -0.012 * S);
        const fPts = [
            [fRoot[0], fRoot[1] - 0.025 * S, fRoot[2]],
            [fRoot[0] + sgn * 0.045 * S, fRoot[1] - 0.045 * S, fRoot[2] + L.feelerLen * 0.52],
            [fRoot[0] + sgn * 0.068 * S, fRoot[1] - 0.068 * S, fRoot[2] + L.feelerLen]
        ];
        const feelerGeo = makeTaperedTube(fPts, [0.020 * S, 0.013 * S, 0.015 * S], 10, 8, { capEnds: true });
        headOffset.add(makeMesh(`snail_labial_feeler_${side}`, feelerGeo, matSole));
    }

    // 7. Standard Sockets & Analytical Colliders
    const shellCrownPt = evalShellSurface(0.77, 0, -0.012 * S);
    addSocket('rider_seat', shellOffset, shellCrownPt.pos, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('familiar_perch', shellOffset, evalShellSurface(0.66, 26, -0.010 * S).pos, [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('head_top', headOffset, [0, L.craniumH * 0.56, L.headLen * 0.26], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.045 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyMesh, { name: 'col_snail_foot', type: 'capsule', parentNode: bodyPivot, axis: 'z', layer: 'creature' });
    addAutoCollider(shellMainMesh, { name: 'col_snail_shell', type: 'sphere', parentNode: shellPivot, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_snail_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.footRy * 0.5).toFixed(4)),
            frontLegLength: Number((L.footRy * 0.5).toFixed(4)),
            rearLegLength: Number((L.footRy * 0.5).toFixed(4)),
            hipHeight: Number(L.footMidY.toFixed(4)),
            axleSpan: Number((L.len * 0.65).toFixed(4))
        }
    });
}