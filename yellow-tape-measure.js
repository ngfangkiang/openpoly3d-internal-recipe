// Asset: yellow_tape_measure | Pack: construction | OpenPoly3D V1.0 Recipe
// Description: A sturdy, highly detailed contractor-grade yellow tape measure. 
// Uses beveled extrusions, metallic trims, canvas ruler tape, and a belt-clip socket.

export const meta = {
    id: 'yellow_tape_measure',
    name: 'Yellow Tape Measure',
    pack: 'construction',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'usable_tool'],
    sceneTags: ['tool', 'tape', 'measure', 'yellow', 'hardware', 'construction', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'epic'] },
        hasBeltClip: { type: 'boolean', group: 'structure', default: true },
        tapeExtend: { type: 'number', group: 'proportion', default: 0.0, min: 0.0, max: 0.65, step: 0.05 },
        bodyColor: { type: 'color', group: 'style', default: '#F2C94C' },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Tape', values: { rarity: 'common', hasBeltClip: true, tapeExtend: 0.0, bodyColor: '#F2C94C', scale: 1.0 } },
        compact_min: { label: 'Pocket Keyring Tape', values: { rarity: 'common', hasBeltClip: false, tapeExtend: 0.0, bodyColor: '#E2B22A', scale: 0.80 } },
        grand_max: { label: 'Contractor 10M Tape', values: { rarity: 'epic', hasBeltClip: true, tapeExtend: 0.15, bodyColor: '#FFD54F', scale: 1.25 } },
        night_or_state: { label: 'Glow Surveyor Tape', values: { rarity: 'epic', hasBeltClip: true, tapeExtend: 0.45, bodyColor: '#00E5FF', scale: 1.0 } },
        alt_silhouette: { label: 'Extended Laser-Trim Tape', values: { rarity: 'rare', hasBeltClip: true, tapeExtend: 0.60, bodyColor: '#FF3B6B', scale: 1.0 } }
    },
    relatedAssets: ['stylized_hard_hat', 'stylized_claw_hammer', 'stylized_wooden_pallet', 'construction_orange_cone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart, makeCanvasDecal,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'common');
    const hasBeltClip = options.hasBeltClip !== undefined ? Boolean(options.hasBeltClip) : true;
    const tapeExtend = clamp(options.tapeExtend, 0.0, 0.65, 0.0);
    const bodyColor = typeof options.bodyColor === 'string' ? options.bodyColor.trim() : '#F2C94C';
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, hasBeltClip, tapeExtend, bodyColor, scale: S });

    const cBody = resolveHex(bodyColor, '#F2C94C');
    const L = strictLayout({
        S,
        sizeW: 0.12 * S,
        sizeH: 0.12 * S,
        sizeD: 0.055 * S,
        cornerRadius: 0.024 * S
    });

    const matYellow = makeMat('mat_tape_yellow', 'primary_surface', {
        color: cBody, roughness: 0.42, metalness: 0.08, microKind: 'rubber'
    });
    const matRubber = makeMat('mat_tape_black', 'secondary_trim', {
        color: '#1E2229', roughness: 0.62, metalness: 0.05, microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_tape_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmissive = makeMat('mat_tape_glow', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.15, metalness: 0.22,
        emissive: '#FF9E2C', emissiveIntensity: rarity === 'epic' ? 1.10 : 0.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const primaryCol = rHex(applied.bodyColor, '#F2C94C');
        if (matByName.mat_tape_yellow) matByName.mat_tape_yellow.color.set(primaryCol);
    });

    // Decal for the tape measure dial face (side profile decoration)
    const matDecalFace = makeCanvasDecal('mat_decal_side', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2229';
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, w * 0.44, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#F2C94C';
        ctx.font = 'bold 36px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('30FT / 9M', w / 2, h / 2 - 12, w * 0.8);

        ctx.fillStyle = '#EEF5FB';
        ctx.font = '22px Arial';
        ctx.fillText('HEAVY DUTY', w / 2, h / 2 + 25, w * 0.8);
    }, { roughness: 0.32, metalness: 0.1 });

    const decLeft = K.makeMesh('tape_logo_left', new THREE.PlaneGeometry(0.048 * S, 0.048 * S), matDecalFace);
    decLeft.position.set(0, L.sizeH * 0.5, L.sizeD * 0.5 + 0.001 * S);
    animGroup.add(decLeft);

    const decRight = K.makeMesh('tape_logo_right', new THREE.PlaneGeometry(0.048 * S, 0.048 * S), matDecalFace);
    decRight.rotation.y = Math.PI;
    decRight.position.set(0, L.sizeH * 0.5, -L.sizeD * 0.5 - 0.001 * S);
    animGroup.add(decRight);

    // Primary rounded box geometry for main chassis
    const bodyGeo = makeRoundedBox(L.sizeW, L.sizeH, L.sizeD, L.cornerRadius, { smoothness: 2.15 });
    const bodyMesh = markNamedPart(makeMesh('tape_main_body', bodyGeo, matYellow));
    bodyMesh.position.set(0, L.sizeH * 0.5, 0);
    animGroup.add(bodyMesh);

    // Ergonomic bumper pads (top, back & bottom protection)
    const gripGeo = makeRoundedBox(L.sizeW * 1.02, L.sizeH * 1.02, L.sizeD * 0.88, L.cornerRadius * 1.1, { smoothness: 2.0 });
    const gripMesh = makeMesh('tape_rubber_grip', gripGeo, matRubber);
    gripMesh.position.set(-0.003 * S, L.sizeH * 0.5, 0);
    animGroup.add(gripMesh);

    // Front tape mouth assembly where ruler blade exits
    const mouthGeo = makeRoundedBox(0.024 * S, 0.038 * S, L.sizeD * 0.94, 0.004 * S, { smoothness: 2.0 });
    const mouthMesh = makeMesh('tape_mouth_block', mouthGeo, matRubber);
    mouthMesh.position.set(L.sizeW * 0.44, L.sizeH * 0.22, 0);
    animGroup.add(mouthMesh);

    // Top lock switch trigger
    const switchGeo = makeRoundedBox(0.034 * S, 0.016 * S, 0.026 * S, 0.003 * S, { smoothness: 1.8 });
    const switchMesh = makeMesh('tape_lock_switch', switchGeo, matRubber);
    switchMesh.position.set(L.sizeW * 0.22, L.sizeH + 0.006 * S, 0);
    animGroup.add(switchMesh);

    // Side screw rivets details
    const rivetGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.002 * S, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetPositions = [
        [-L.sizeW * 0.32, L.sizeH * 0.24],
        [-L.sizeW * 0.32, L.sizeH * 0.76],
        [L.sizeW * 0.28, L.sizeH * 0.76]
    ];
    rivetPositions.forEach((pos, idx) => {
        const rivetL = makeMesh(`tape_rivet_l_${idx}`, rivetGeo, matSteel);
        rivetL.position.set(pos[0], pos[1], L.sizeD * 0.5 + 0.001 * S);
        animGroup.add(rivetL);

        const rivetR = makeMesh(`tape_rivet_r_${idx}`, rivetGeo, matSteel);
        rivetR.position.set(pos[0], pos[1], -L.sizeD * 0.5 - 0.001 * S);
        animGroup.add(rivetR);
    });

    // Belt clip on one of the side walls
    if (hasBeltClip) {
        const clipShape = [
            [0, 0], [0.008 * S, 0], [0.008 * S, 0.052 * S], 
            [-0.012 * S, 0.052 * S], [-0.012 * S, 0.045 * S], [0, 0.045 * S]
        ];
        const clipGeo = makeBeveledExtrude(clipShape, 0.022 * S, 0.002 * S, { axis: 'z' });
        const clipMesh = makeMesh('tape_belt_clip', clipGeo, matSteel);
        clipMesh.position.set(-0.018 * S, L.sizeH * 0.28, L.sizeD * 0.5 + 0.004 * S);
        animGroup.add(clipMesh);
    }

    // Interactive extendable tape measure rule/blade
    if (tapeExtend > 0.005) {
        const tapeLen = tapeExtend;
        const tapeSteps = 12;
        const tapePts = [];
        for (let i = 0; i <= tapeSteps; i++) {
            const ratio = i / tapeSteps;
            const x = L.sizeW * 0.44 + ratio * tapeLen;
            const y = L.sizeH * 0.22 - (ratio * ratio * 0.014 * S); // Slanted/drooping curve
            tapePts.push([x, y, 0]);
        }
        const matRulerDecal = makeCanvasDecal('mat_ruler_blade', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, w, h);
            
            ctx.fillStyle = '#000000';
            const numTicks = 64;
            for (let t = 0; t <= numTicks; t++) {
                const tickX = (t / numTicks) * w;
                const isMajor = t % 8 === 0;
                const isMedium = t % 4 === 0 && !isMajor;
                const tickH = isMajor ? h * 0.38 : (isMedium ? h * 0.25 : h * 0.15);
                
                ctx.fillRect(tickX - 1, 0, 2, tickH);
                ctx.fillRect(tickX - 1, h - tickH, 2, tickH);
                
                if (isMajor && t > 0) {
                    ctx.font = 'bold 18px Arial';
                    ctx.fillText(`${t / 8}`, tickX - 5, h * 0.5 + 6);
                }
            }
        }, { roughness: 0.18, metalness: 0.45 });

        const tapeBladeGeo = makeTaperedTube(tapePts, 0.024 * S, 12, 6, { profile: 'ribbon' });
        const tapeBladeMesh = makeMesh('tape_extended_blade', tapeBladeGeo, matRulerDecal, false);
        animGroup.add(tapeBladeMesh);

        // Blade metal end-hook block
        const hookGeo = makeRoundedBox(0.005 * S, 0.028 * S, 0.026 * S, 0.002 * S, { smoothness: 1.8 });
        const hookMesh = makeMesh('tape_blade_hook', hookGeo, matSteel);
        const lastPt = tapePts[tapePts.length - 1];
        hookMesh.position.set(lastPt[0], lastPt[1] - 0.004 * S, lastPt[2]);
        animGroup.add(hookMesh);
    }

    // Standard Socket interfaces & Physics Collider
    addSocket('pickup_center', animGroup, [0, L.sizeH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_tape_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}