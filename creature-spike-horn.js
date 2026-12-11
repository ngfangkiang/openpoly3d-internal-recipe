// Asset: creature_spike_horn | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted monster-drop spiked horn trophy with keratin ridges, dorsal spurs, optional riveted collar & runic essence core.

export const meta = {
    id: 'creature_spike_horn',
    name: 'Creature Spike Horn',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_trophy', 'monster_drop'],
    sceneTags: ['creature', 'horn', 'spike', 'trophy', 'loot', 'pickup', 'monster_drop', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornCurve: { type: 'number', group: 'proportion', default: 0.55, min: 0.25, max: 0.85, step: 0.10 },
        spikeCount: { type: 'integer', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasIronCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apex Spike Horn', values: { rarity: 'epic', accentColor: '', hornCurve: 0.55, spikeCount: 4, hasIronCollar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Youngling Spur', values: { rarity: 'rare', accentColor: '', hornCurve: 0.25, spikeCount: 2, hasIronCollar: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Elder Wyrm Horn', values: { rarity: 'legendary', accentColor: '', hornCurve: 0.85, spikeCount: 6, hasIronCollar: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Runic Night Horn', values: { rarity: 'epic', accentColor: '#00E5FF', hornCurve: 0.65, spikeCount: 5, hasIronCollar: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Raw Fang Trophy', values: { rarity: 'legendary', accentColor: '#FF3B6B', hornCurve: 0.75, spikeCount: 3, hasIronCollar: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_aegis_greatsword', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornCurve = clamp(options.hornCurve, 0.25, 0.85, 0.55);
    const spikeCount = clampInt(options.spikeCount, 2, 6, 4);
    const hasIronCollar = options.hasIronCollar !== undefined ? Boolean(options.hasIronCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, hornCurve, spikeCount, hasIronCollar, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { bone: '#DFD2BC', tip: '#3A3E48', metal: '#8E99A8', leather: '#5A3A22', core: '#2F81F7' },
        epic: { bone: '#E8D9C0', tip: '#362B38', metal: '#D4A24C', leather: '#523420', core: '#A371F7' },
        legendary: { bone: '#F2E4CC', tip: '#4A1E24', metal: '#E6B84C', leather: '#47281A', core: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        hornCurve,
        spikeCount,
        hasIronCollar,
        pedestalH: 0.052 * S,
        rPedestal: 0.112 * S,
        hornH: 0.44 * S,
        rBase: 0.086 * S,
        rTip: 0.007 * S,
        rRivet: 0.0085 * S
    });

    const matBone = makeMat('mat_horn_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.78, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matTip = makeMat('mat_horn_tip', 'secondary_trim', {
        color: pal.tip, roughness: 0.34, metalness: 0.08,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_horn_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matMetal = makeMat('mat_horn_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_horn_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.15,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.9, pulseAmpRange: [0.85, 1.35] });

    const matTagDecal = makeCanvasDecal('mat_horn_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#EFE3C8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.36, w * 0.20, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.39, h * 0.44);
        ctx.lineTo(w * 0.61, h * 0.44);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#3A281A';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX', w * 0.5, h * 0.74, w * 0.76);
    }, { width: 256, height: 256, roughness: 0.80, metalness: 0.0, fallbackColor: '#EFE3C8' });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_horn_bone) matByName.mat_horn_bone.color.set(p.bone);
        if (matByName.mat_horn_tip) matByName.mat_horn_tip.color.set(p.tip);
        if (matByName.mat_horn_metal) matByName.mat_horn_metal.color.set(p.metal);
        if (matByName.mat_horn_leather) matByName.mat_horn_leather.color.set(p.leather);
        if (matByName.mat_horn_core) {
            matByName.mat_horn_core.color.set(c);
            setDayEmissive(matByName.mat_horn_core, c, 0.35);
            setNightEmissive(matByName.mat_horn_core, c, 1.45);
        }
    });

    const evalHornPoint = (u) => [
        0.036 * S * Math.sin(u * Math.PI * 0.85) * L.hornCurve,
        0.030 * S + L.hornH * (u - 0.12 * L.hornCurve * u * u),
        -0.024 * S - 0.14 * S * L.hornCurve * Math.sin(u * Math.PI * 0.72) + 0.19 * S * L.hornCurve * (u * u)
    ];

    const evalHornRadius = (u) => {
        const clamped = Math.max(0, Math.min(1, u));
        return L.rTip + (L.rBase - L.rTip) * Math.pow(1 - clamped, 1.32);
    };

    const evalHornFrame = (u) => {
        const eps = 0.015;
        const p0 = evalHornPoint(Math.max(0, u - eps));
        const p1 = evalHornPoint(Math.min(1, u + eps));
        const T = new THREE.Vector3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
        const ref = new THREE.Vector3(0, 0, -1);
        const B = new THREE.Vector3().crossVectors(T, ref).normalize();
        const N = new THREE.Vector3().crossVectors(B, T).normalize();
        return { p: evalHornPoint(u), T, N, B };
    };

    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPedestal, 0],
        [L.rPedestal * 1.04, L.pedestalH * 0.32],
        [L.rPedestal * 0.90, L.pedestalH * 0.78],
        [L.rBase * 1.04, L.pedestalH],
        [0, L.pedestalH]
    ], lodSeg(18, 10)));
    const baseMesh = markNamedPart(makeMesh('horn_base_pedestal', baseGeo, matBone));
    baseMesh.position.set(0, 0, -0.024 * S);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const marrowGeo = makeLatheProfile([
        [0, 0.002 * S],
        [L.rPedestal * 0.72, 0.002 * S],
        [L.rPedestal * 0.68, L.pedestalH * 0.25],
        [0, L.pedestalH * 0.25]
    ], lodSeg(12, 8));
    const marrowMesh = makeMesh('horn_base_marrow', marrowGeo, matTip);
    marrowMesh.position.set(0, 0, -0.024 * S);
    animGroup.add(marrowMesh);
    marrowGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.18) * Math.PI;
        const knuckleGeo = makeSmoothBlob(0.032 * S, {
            wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2,
            scaleX: 1.15, scaleY: 0.72, scaleZ: 0.95, seed: 21 + i * 7
        });
        const knuckle = makeMesh(`horn_root_knuckle_${i + 1}`, knuckleGeo, matBone);
        knuckle.position.set(
            Math.cos(ang) * L.rPedestal * 0.86,
            L.pedestalH * 0.42,
            -0.024 * S + Math.sin(ang) * L.rPedestal * 0.86
        );
        knuckle.rotation.y = -ang + (rand() - 0.5) * 0.12;
        animGroup.add(knuckle);
        knuckleGeo.dispose();
    }

    const shaftPts = [];
    const shaftRadii = [];
    for (let i = 0; i <= 14; i++) {
        const u = (i / 14) * 0.76;
        shaftPts.push(evalHornPoint(u));
        shaftRadii.push(evalHornRadius(u));
    }
    const shaftGeo = bakeConvexEdgeHighlight(makeTaperedTube(shaftPts, shaftRadii, lodSeg(22, 12), lodSeg(14, 8), {
        profile: 'round', capEnds: true
    }));
    animGroup.add(markNamedPart(makeMesh('horn_main_shaft', shaftGeo, matBone)));
    shaftGeo.dispose();

    const tipPts = [];
    const tipRadii = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const u = 0.68 + t * 0.34;
        const pt = u <= 1.0 ? evalHornPoint(u) : (() => {
            const fEnd = evalHornFrame(1.0);
            const ext = (u - 1.0) * L.hornH * 0.85;
            return [fEnd.p[0] + fEnd.T.x * ext, fEnd.p[1] + fEnd.T.y * ext, fEnd.p[2] + fEnd.T.z * ext];
        })();
        tipPts.push(pt);
        const baseR = evalHornRadius(Math.min(1.0, u));
        tipRadii.push(i === 8 ? 0.004 * S : baseR + (1 - t) * 0.006 * S);
    }
    const tipGeo = bakeConvexEdgeHighlight(makeTaperedTube(tipPts, tipRadii, lodSeg(14, 8), lodSeg(12, 8), {
        profile: 'round', capEnds: true
    }));
    animGroup.add(markNamedPart(makeMesh('horn_tip_sheath', tipGeo, matTip)));
    tipGeo.dispose();

    const ringUs = [0.16, 0.30, 0.44, 0.58];
    const ringSegs = lodSeg(14, 10);
    for (let rIdx = 0; rIdx < ringUs.length; rIdx++) {
        const u = ringUs[rIdx];
        const { p, N, B } = evalHornFrame(u);
        const rLoop = evalHornRadius(u) + 0.003 * S;
        const loopPts = [];
        for (let k = 0; k < ringSegs; k++) {
            const a = (k / ringSegs) * Math.PI * 2;
            const ca = Math.cos(a), sa = Math.sin(a);
            loopPts.push([
                p[0] + (N.x * ca + B.x * sa) * rLoop,
                p[1] + (N.y * ca + B.y * sa) * rLoop,
                p[2] + (N.z * ca + B.z * sa) * rLoop
            ]);
        }
        const ringGeo = makeTaperedTube(loopPts, (0.0105 - rIdx * 0.0014) * S, ringSegs, 6, {
            profile: 'round', closed: true
        });
        animGroup.add(makeMesh(`horn_growth_ring_${rIdx + 1}`, ringGeo, matBone));
        ringGeo.dispose();
    }

    for (let i = 0; i < L.spikeCount; i++) {
        const t = L.spikeCount === 1 ? 0.5 : i / (L.spikeCount - 1);
        const u = 0.24 + t * 0.48;
        const { p, T, N, B } = evalHornFrame(u);
        const rLocal = evalHornRadius(u);
        const dir = new THREE.Vector3().copy(N).multiplyScalar(0.88).addScaledVector(T, 0.42).normalize();
        const sideJitter = (rand() - 0.5) * 0.10;
        dir.addScaledVector(B, sideJitter).normalize();

        const spikeLen = (0.078 - t * 0.032) * S;
        const rSpikeBase = (0.019 - t * 0.006) * S;
        const pStart = [
            p[0] + dir.x * (rLocal - 0.018 * S),
            p[1] + dir.y * (rLocal - 0.018 * S),
            p[2] + dir.z * (rLocal - 0.018 * S)
        ];
        const pMid = [
            p[0] + dir.x * (rLocal + spikeLen * 0.48) + T.x * (spikeLen * 0.14),
            p[1] + dir.y * (rLocal + spikeLen * 0.48) + T.y * (spikeLen * 0.14),
            p[2] + dir.z * (rLocal + spikeLen * 0.48) + T.z * (spikeLen * 0.14)
        ];
        const pEnd = [
            p[0] + dir.x * (rLocal + spikeLen) + T.x * (spikeLen * 0.42),
            p[1] + dir.y * (rLocal + spikeLen) + T.y * (spikeLen * 0.42),
            p[2] + dir.z * (rLocal + spikeLen) + T.z * (spikeLen * 0.42)
        ];

        const spikeGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            [pStart, pMid, pEnd],
            [rSpikeBase, rSpikeBase * 0.56, 0.003 * S],
            8, 8, { profile: 'round', capEnds: true }
        ));
        animGroup.add(markNamedPart(makeMesh(`horn_dorsal_spike_${i + 1}`, spikeGeo, matTip)));
        spikeGeo.dispose();

        const sockGeo = makeSmoothBlob(rSpikeBase * 1.18, {
            wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.0, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 60 + i
        });
        const sockMesh = makeMesh(`horn_spike_socket_${i + 1}`, sockGeo, matBone);
        sockMesh.position.set(
            p[0] + dir.x * (rLocal - 0.002 * S),
            p[1] + dir.y * (rLocal - 0.002 * S),
            p[2] + dir.z * (rLocal - 0.002 * S)
        );
        animGroup.add(sockMesh);
        sockGeo.dispose();
    }

    const spurFrame = evalHornFrame(0.36);
    const spurR = evalHornRadius(0.36);
    const spurDir = new THREE.Vector3().copy(spurFrame.B).multiplyScalar(-0.86)
        .addScaledVector(spurFrame.T, 0.46).addScaledVector(spurFrame.N, 0.20).normalize();
    const spurLen = 0.088 * S;
    const spurGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [
            spurFrame.p[0] + spurDir.x * (spurR - 0.018 * S),
            spurFrame.p[1] + spurDir.y * (spurR - 0.018 * S),
            spurFrame.p[2] + spurDir.z * (spurR - 0.018 * S)
        ],
        [
            spurFrame.p[0] + spurDir.x * (spurR + spurLen * 0.52) + spurFrame.T.x * (spurLen * 0.16),
            spurFrame.p[1] + spurDir.y * (spurR + spurLen * 0.52) + spurFrame.T.y * (spurLen * 0.16),
            spurFrame.p[2] + spurDir.z * (spurR + spurLen * 0.52) + spurFrame.T.z * (spurLen * 0.16)
        ],
        [
            spurFrame.p[0] + spurDir.x * (spurR + spurLen) + spurFrame.T.x * (spurLen * 0.45),
            spurFrame.p[1] + spurDir.y * (spurR + spurLen) + spurFrame.T.y * (spurLen * 0.45),
            spurFrame.p[2] + spurDir.z * (spurR + spurLen) + spurFrame.T.z * (spurLen * 0.45)
        ]
    ], [0.022 * S, 0.012 * S, 0.003 * S], 8, 8, { profile: 'round', capEnds: true }));
    animGroup.add(markNamedPart(makeMesh('horn_side_spur', spurGeo, matTip)));
    spurGeo.dispose();

    const spurSockGeo = makeSmoothBlob(0.025 * S, { wSeg: 8, hSeg: 6, amp: 0.12, seed: 91 });
    const spurSock = makeMesh('horn_side_spur_socket', spurSockGeo, matBone);
    spurSock.position.set(
        spurFrame.p[0] + spurDir.x * (spurR - 0.002 * S),
        spurFrame.p[1] + spurDir.y * (spurR - 0.002 * S),
        spurFrame.p[2] + spurDir.z * (spurR - 0.002 * S)
    );
    animGroup.add(spurSock);
    spurSockGeo.dispose();

    if (L.hasIronCollar) {
        const wrapPts = [];
        const wrapRadii = [];
        for (let i = 0; i <= 5; i++) {
            const u = 0.09 + (i / 5) * 0.17;
            wrapPts.push(evalHornPoint(u));
            wrapRadii.push(evalHornRadius(u) + 0.008 * S);
        }
        const wrapGeo = makeTaperedTube(wrapPts, wrapRadii, 10, lodSeg(14, 10), { profile: 'round', capEnds: true });
        animGroup.add(markNamedPart(makeMesh('horn_leather_wrap', wrapGeo, matLeather)));
        wrapGeo.dispose();

        const cFrame = evalHornFrame(0.175);
        const rCollar = evalHornRadius(0.175) + 0.015 * S;
        const collarPts = [];
        for (let k = 0; k < 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            const ca = Math.cos(a), sa = Math.sin(a);
            collarPts.push([
                cFrame.p[0] + (cFrame.N.x * ca + cFrame.B.x * sa) * rCollar,
                cFrame.p[1] + (cFrame.N.y * ca + cFrame.B.y * sa) * rCollar,
                cFrame.p[2] + (cFrame.N.z * ca + cFrame.B.z * sa) * rCollar
            ]);
        }
        const collarGeo = bakeConvexEdgeHighlight(makeTaperedTube(collarPts, 0.014 * S, 16, 8, {
            profile: 'rect', squareness: 0.72, closed: true
        }));
        animGroup.add(markNamedPart(makeMesh('horn_metal_collar', collarGeo, matMetal)));
        collarGeo.dispose();

        for (let sIdx = 0; sIdx < 2; sIdx++) {
            const uStrap = sIdx === 0 ? 0.115 : 0.235;
            const sFrame = evalHornFrame(uStrap);
            const rStrap = evalHornRadius(uStrap) + 0.011 * S;
            const sPts = [];
            for (let k = 0; k < 14; k++) {
                const a = (k / 14) * Math.PI * 2;
                const ca = Math.cos(a), sa = Math.sin(a);
                sPts.push([
                    sFrame.p[0] + (sFrame.N.x * ca + sFrame.B.x * sa) * rStrap,
                    sFrame.p[1] + (sFrame.N.y * ca + sFrame.B.y * sa) * rStrap,
                    sFrame.p[2] + (sFrame.N.z * ca + sFrame.B.z * sa) * rStrap
                ]);
            }
            const strapGeo = makeTaperedTube(sPts, 0.0065 * S, 14, 6, { profile: 'strap', closed: true });
            animGroup.add(makeMesh(`horn_leather_strap_${sIdx + 1}`, strapGeo, matLeather));
            strapGeo.dispose();
        }

        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const ca = Math.cos(a), sa = Math.sin(a);
            const riv = makeMesh(`horn_collar_rivet_${i + 1}`, rivetGeo, matMetal);
            riv.position.set(
                cFrame.p[0] + (cFrame.N.x * ca + cFrame.B.x * sa) * (rCollar + 0.010 * S),
                cFrame.p[1] + (cFrame.N.y * ca + cFrame.B.y * sa) * (rCollar + 0.010 * S),
                cFrame.p[2] + (cFrame.N.z * ca + cFrame.B.z * sa) * (rCollar + 0.010 * S)
            );
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        const frontDir = new THREE.Vector3().copy(cFrame.N).multiplyScalar(-1).normalize();
        const bezelCenter = [
            cFrame.p[0] + frontDir.x * (rCollar + 0.012 * S),
            cFrame.p[1] + frontDir.y * (rCollar + 0.012 * S),
            cFrame.p[2] + frontDir.z * (rCollar + 0.012 * S)
        ];
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.014 * S], [0.032 * S, -0.014 * S], [0.036 * S, 0.004 * S],
            [0.026 * S, 0.014 * S], [0, 0.008 * S]
        ], 10));
        const bezelMesh = markNamedPart(makeMesh('horn_core_bezel', bezelGeo, matMetal));
        bezelMesh.position.set(bezelCenter[0], bezelCenter[1], bezelCenter[2]);
        bezelMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [
            bezelCenter[0] + frontDir.x * 0.012 * S,
            bezelCenter[1] + frontDir.y * 0.012 * S,
            bezelCenter[2] + frontDir.z * 0.012 * S
        ], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['y'], limitsDeg: { y: [-180, 180] }
        });
        const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
        const coreMesh = markNamedPart(makeMesh('horn_essence_core', coreGeo, matCore));
        coreMesh.scale.set(0.88, 1.15, 0.72);
        corePivot.add(coreMesh);
        coreGeo.dispose();

        const rearLugGeo = makeRoundedBox(0.026 * S, 0.028 * S, 0.028 * S, 0.005 * S, 1, 2.2);
        const rearLug = makeMesh('horn_rear_shackle_lug', rearLugGeo, matMetal);
        rearLug.position.set(
            cFrame.p[0] + cFrame.N.x * (rCollar + 0.006 * S),
            cFrame.p[1] + cFrame.N.y * (rCollar + 0.006 * S),
            cFrame.p[2] + cFrame.N.z * (rCollar + 0.006 * S)
        );
        animGroup.add(rearLug);
        rearLugGeo.dispose();

        const shacklePts = [];
        const rShackle = 0.020 * S;
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            shacklePts.push([
                cFrame.p[0] + cFrame.N.x * (rCollar + 0.024 * S) + Math.cos(a) * rShackle,
                cFrame.p[1] + cFrame.N.y * (rCollar + 0.024 * S) - 0.012 * S + Math.sin(a) * rShackle,
                cFrame.p[2] + cFrame.N.z * (rCollar + 0.024 * S)
            ]);
        }
        const shackleGeo = makeTaperedTube(shacklePts, 0.005 * S, 12, 6, { profile: 'round', closed: true });
        animGroup.add(markNamedPart(makeMesh('horn_rear_ring', shackleGeo, matMetal)));
        shackleGeo.dispose();

        const tagAnchor = [
            cFrame.p[0] + cFrame.B.x * (rCollar + 0.018 * S),
            cFrame.p[1] + cFrame.B.y * (rCollar + 0.018 * S),
            cFrame.p[2] + cFrame.B.z * (rCollar + 0.018 * S)
        ];
        const linkGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.2);
        const linkMesh = makeMesh('horn_tag_ring', linkGeo, matMetal);
        linkMesh.position.set(tagAnchor[0], tagAnchor[1], tagAnchor[2]);
        animGroup.add(linkMesh);
        linkGeo.dispose();

        const tagGeo = makeRoundedBox(0.054 * S, 0.068 * S, 0.010 * S, 0.004 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('horn_trophy_tag', tagGeo, matLeather));
        tagMesh.position.set(
            tagAnchor[0] + cFrame.B.x * 0.018 * S,
            Math.max(0.064 * S, tagAnchor[1] - 0.032 * S),
            tagAnchor[2] + 0.010 * S
        );
        tagMesh.rotation.set(-0.08, 0.42, 0.06);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('horn_tag_decal', tagMesh, matTagDecal, [0.044 * S, 0.056 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tagMesh
        });
    }

    addSocket('pickup_center', animGroup, [0, L.hornH * 0.46, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_horn_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}